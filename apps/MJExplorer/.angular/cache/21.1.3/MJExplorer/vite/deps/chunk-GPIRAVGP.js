import {
  __name
} from "./chunk-Y566SOV5.js";
import {
  __async
} from "./chunk-EGNDA33F.js";

// ../../node_modules/@mermaid-js/parser/dist/mermaid-parser.core.mjs
var parsers = {};
var initializers = {
  info: __name(() => __async(null, null, function* () {
    const { createInfoServices: createInfoServices2 } = yield import("./info-J43DQDTF-FK2WJ2ZQ.js");
    const parser = createInfoServices2().Info.parser.LangiumParser;
    parsers.info = parser;
  }), "info"),
  packet: __name(() => __async(null, null, function* () {
    const { createPacketServices: createPacketServices2 } = yield import("./packet-YPE3B663-7VZ73ER2.js");
    const parser = createPacketServices2().Packet.parser.LangiumParser;
    parsers.packet = parser;
  }), "packet"),
  pie: __name(() => __async(null, null, function* () {
    const { createPieServices: createPieServices2 } = yield import("./pie-LRSECV5Y-K7D65QGE.js");
    const parser = createPieServices2().Pie.parser.LangiumParser;
    parsers.pie = parser;
  }), "pie"),
  treeView: __name(() => __async(null, null, function* () {
    const { createTreeViewServices: createTreeViewServices2 } = yield import("./treeView-BLDUP644-ADOHQUDX.js");
    const parser = createTreeViewServices2().TreeView.parser.LangiumParser;
    parsers.treeView = parser;
  }), "treeView"),
  architecture: __name(() => __async(null, null, function* () {
    const { createArchitectureServices: createArchitectureServices2 } = yield import("./architecture-7EHR7CIX-FAI72UOR.js");
    const parser = createArchitectureServices2().Architecture.parser.LangiumParser;
    parsers.architecture = parser;
  }), "architecture"),
  gitGraph: __name(() => __async(null, null, function* () {
    const { createGitGraphServices: createGitGraphServices2 } = yield import("./gitGraph-WXDBUCRP-KWGEQIGP.js");
    const parser = createGitGraphServices2().GitGraph.parser.LangiumParser;
    parsers.gitGraph = parser;
  }), "gitGraph"),
  eventmodeling: __name(() => __async(null, null, function* () {
    const { createEventModelingServices: createEventModelingServices2 } = yield import("./eventmodeling-FCH6USID-HI2IIDSW.js");
    const parser = createEventModelingServices2().EventModel.parser.LangiumParser;
    parsers.eventmodeling = parser;
  }), "eventmodeling"),
  radar: __name(() => __async(null, null, function* () {
    const { createRadarServices: createRadarServices2 } = yield import("./radar-GUYGQ44K-RW6CYFCT.js");
    const parser = createRadarServices2().Radar.parser.LangiumParser;
    parsers.radar = parser;
  }), "radar"),
  treemap: __name(() => __async(null, null, function* () {
    const { createTreemapServices: createTreemapServices2 } = yield import("./treemap-LRROVOQU-675USRN6.js");
    const parser = createTreemapServices2().Treemap.parser.LangiumParser;
    parsers.treemap = parser;
  }), "treemap"),
  wardley: __name(() => __async(null, null, function* () {
    const { createWardleyServices: createWardleyServices2 } = yield import("./wardley-L42UT6IY-4PL3SSJR.js");
    const parser = createWardleyServices2().Wardley.parser.LangiumParser;
    parsers.wardley = parser;
  }), "wardley")
};
function parse(diagramType, text) {
  return __async(this, null, function* () {
    const initializer = initializers[diagramType];
    if (!initializer) {
      throw new Error(`Unknown diagram type: ${diagramType}`);
    }
    if (!parsers[diagramType]) {
      yield initializer();
    }
    const parser = parsers[diagramType];
    const result = parser.parse(text);
    if (result.lexerErrors.length > 0 || result.parserErrors.length > 0) {
      throw new MermaidParseError(result);
    }
    return result.value;
  });
}
__name(parse, "parse");
var MermaidParseError = class extends Error {
  constructor(result) {
    const lexerErrors = result.lexerErrors.map((err) => {
      const line = err.line !== void 0 && !isNaN(err.line) ? err.line : "?";
      const column = err.column !== void 0 && !isNaN(err.column) ? err.column : "?";
      return `Lexer error on line ${line}, column ${column}: ${err.message}`;
    }).join("\n");
    const parserErrors = result.parserErrors.map((err) => {
      const line = err.token.startLine !== void 0 && !isNaN(err.token.startLine) ? err.token.startLine : "?";
      const column = err.token.startColumn !== void 0 && !isNaN(err.token.startColumn) ? err.token.startColumn : "?";
      return `Parse error on line ${line}, column ${column}: ${err.message}`;
    }).join("\n");
    super(`Parsing failed: ${lexerErrors} ${parserErrors}`);
    this.result = result;
  }
  static {
    __name(this, "MermaidParseError");
  }
};

export {
  parse
};
//# sourceMappingURL=chunk-GPIRAVGP.js.map
