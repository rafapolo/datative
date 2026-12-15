import { describe, expect, test } from "bun:test";
import { parseDateValue, sortRowsNewestFirst, rowDateKey } from "../src/lookup-sort";

describe("parseDateValue", () => {
  test("ISO, ISO with time, dd/mm/yyyy and epoch ms", () => {
    expect(parseDateValue("2016-08-03")).toBe(20160803);
    expect(parseDateValue("2024-06-06 00:00:00")).toBe(20240606);
    expect(parseDateValue("07/08/2008")).toBe(20080807);
    expect(parseDateValue("2005")).toBe(20050000);
    expect(parseDateValue(1425945600000)).toBe(20150310);
  });
  test("non-dates", () => {
    expect(parseDateValue(null)).toBeNull();
    expect(parseDateValue("BANCO X")).toBeNull();
    expect(parseDateValue(150)).toBeNull();
  });
});

describe("sortRowsNewestFirst", () => {
  test("sorts by the first date column, undated rows last", () => {
    const rows = [
      { nome: "a", data_inicio: "2010-01-01" },
      { nome: "b", data_inicio: null },
      { nome: "c", data_inicio: "22/03/2022" },
      { nome: "d", data_inicio: "2015-05-05" },
    ];
    expect(sortRowsNewestFirst(rows).map((r) => r.nome)).toEqual(["c", "d", "a", "b"]);
  });
  test("falls back to ano/mes", () => {
    const rows = [
      { ano: 2017, mes: 1 },
      { ano: 2018, mes: 6 },
      { ano: 2018, mes: 12 },
    ];
    expect(sortRowsNewestFirst(rows)).toEqual([
      { ano: 2018, mes: 12 },
      { ano: 2018, mes: 6 },
      { ano: 2017, mes: 1 },
    ]);
  });
  test("leaves undated datasets untouched", () => {
    const rows = [{ nome: "b" }, { nome: "a" }];
    expect(sortRowsNewestFirst(rows)).toBe(rows);
  });
});

describe("sortRowsNewestFirst — source quirks", () => {
  test("yyyymm ano_mes, AnoCalendario, dat_ prefix", () => {
    expect(sortRowsNewestFirst([{ ano_mes: 200006 }, { ano_mes: 201912 }])[0]).toEqual({ ano_mes: 201912 });
    expect(sortRowsNewestFirst([{ AnoCalendario: "2019" }, { AnoCalendario: "2024" }])[0]).toEqual({ AnoCalendario: "2024" });
    const ibama = [{ dat_embargo: "2003-09-19T00:00:00.000" }, { dat_embargo: "2011-01-02T00:00:00.000" }];
    expect(sortRowsNewestFirst(ibama)[0]).toBe(ibama[1]);
  });
  test("empty date column falls back to ano", () => {
    const rows = [
      { data_despesa: "2010-05-01", ano: 2010 },
      { data_despesa: null, ano: 2018 },
      { data_despesa: "2014-01-01", ano: 2014 },
    ];
    expect(sortRowsNewestFirst(rows).map((r) => r.ano)).toEqual([2018, 2014, 2010]);
  });
});

describe("rowDateKey picks an event date, never a bookkeeping one", () => {
  test("skips birth and extraction dates", () => {
    const rows = [{ data_nascimento: "1960-01-02", data_extracao: "2025-05-01", ano: 2014 }];
    expect(rowDateKey(rows)!(rows[0])).toBe(20140000);
  });
  test("reads *_at, CamelCase Dat… and year columns", () => {
    const at = [{ last_recibo_at: "2019-03-04T10:00:00" }];
    expect(rowDateKey(at)!(at[0])).toBe(20190304);
    const dat = [{ DatGeracaoConjuntoDados: "2025-01-01", DatInicioVigencia: "2021-07-01" }];
    expect(rowDateKey(dat)!(dat[0])).toBe(20210701);
    const year = [{ year: 2016 }];
    expect(rowDateKey(year)!(year[0])).toBe(20160000);
  });
});

describe("rowDateKey falls through empty date columns", () => {
  test("first filled date column wins, then ano", () => {
    const rows = [
      { data_publicacao: null, data_inicio_oferta: "2019-05-02", ano: 2018 },
      { data_publicacao: null, data_inicio_oferta: null, ano: 2017 },
      { data_publicacao: "2020-01-01", data_inicio_oferta: "2019-05-02", ano: 2018 },
    ];
    const key = rowDateKey(rows)!;
    expect(rows.map(key)).toEqual([20190502, 20170000, 20200101]);
  });
  test("year-month periods and no expiry dates", () => {
    const rows = [{ AnmPeriodoReferencia: "2024-03", data_vencimento: "2031-01-01" }];
    expect(rowDateKey(rows)!(rows[0])).toBe(20240300);
  });
});
