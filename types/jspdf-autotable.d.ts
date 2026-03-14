declare module "jspdf-autotable" {
  import type { jsPDF } from "jspdf";

  interface CellDef {
    content: string;
    colSpan?: number;
    rowSpan?: number;
    styles?: Partial<Styles>;
  }

  interface Styles {
    fillColor: number[] | false;
    textColor: number[];
    fontSize: number;
    fontStyle: string;
    halign: "left" | "center" | "right";
    valign: "top" | "middle" | "bottom";
    cellPadding: number;
    cellWidth: number | "auto" | "wrap";
    lineColor: number[];
    lineWidth: number;
    overflow: "linebreak" | "ellipsize" | "visible" | "hidden";
  }

  interface CellHookData {
    cell: {
      raw: unknown;
      styles: Partial<Styles>;
      text: string[];
      x: number;
      y: number;
      width: number;
      height: number;
    };
    row: { index: number; raw: unknown[] };
    column: { index: number; dataKey: string | number };
    section: "head" | "body" | "foot";
  }

  interface AutoTableOptions {
    startY?: number;
    head?: Array<string[]>;
    body?: Array<Array<string | CellDef>>;
    foot?: Array<string[]>;
    margin?: { top?: number; right?: number; bottom?: number; left?: number };
    headStyles?: Partial<Styles>;
    bodyStyles?: Partial<Styles>;
    footStyles?: Partial<Styles>;
    alternateRowStyles?: Partial<Styles>;
    columnStyles?: Record<number | string, Partial<Styles>>;
    didParseCell?: (data: CellHookData) => void;
    didDrawCell?: (data: CellHookData) => void;
    willDrawCell?: (data: CellHookData) => void;
    theme?: "striped" | "grid" | "plain";
    styles?: Partial<Styles>;
    showHead?: "everyPage" | "firstPage" | "never";
    showFoot?: "everyPage" | "lastPage" | "never";
  }

  export default function autoTable(doc: jsPDF, options: AutoTableOptions): void;
}
