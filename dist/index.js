(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined")
      return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // index.tsx
  var import_react5 = __toESM(__require("react"), 1);
  var import_client = __toESM(__require("react-dom/client"), 1);

  // App.tsx
  var import_react4 = __require("react");

  // types.ts
  var PMode = /* @__PURE__ */ ((PMode2) => {
    PMode2["PMODE1"] = "PMODE1";
    PMode2["PMODE4"] = "PMODE4";
    return PMode2;
  })(PMode || {});
  var ExportFormat = /* @__PURE__ */ ((ExportFormat2) => {
    ExportFormat2["PNG"] = "PNG";
    ExportFormat2["C"] = "C";
    ExportFormat2["ASM"] = "ASM";
    return ExportFormat2;
  })(ExportFormat || {});

  // constants.ts
  var WIDTH_PMODE1 = 128;
  var HEIGHT_PMODE1 = 96;
  var WIDTH_PMODE4 = 256;
  var HEIGHT_PMODE4 = 192;
  var ZOOM_PMODE1 = 10;
  var ZOOM_PMODE4 = 5;
  var PALETTES_PMODE1 = [
    ["#00FF00", "#FF0000", "#FFFF00", "#0000FF"],
    // Set 1: Green, Red, Yellow, Blue
    ["#F5F5F5", "#00FFFF", "#FF00FF", "#FFA500"]
    // Set 2: Buff, Cyan, Magenta, Orange
  ];
  var PALETTES_PMODE4 = [
    ["#000000", "#00FF00"],
    // Set 1: Black, Green
    ["#000000", "#F5F5F5"]
    // Set 2: Black, Buff
  ];
  var PALETTE_NAMES_SET_PMODE1 = [
    ["GREEN", "RED", "YELLOW", "BLUE"],
    ["BUFF", "CYAN", "MAGENTA", "ORANGE"]
  ];
  var PALETTE_NAMES_SET_PMODE4 = [
    ["BLACK", "GREEN"],
    ["BLACK", "BUFF"]
  ];

  // components/Sidebar.tsx
  var import_jsx_runtime = __require("react/jsx-runtime");
  var Sidebar = ({
    currentTool,
    setTool,
    currentColorIdx,
    setColorIdx,
    isPermuteActive,
    onTogglePermute,
    onTogglePalette,
    paletteIdx,
    palette,
    fontSizeIdx = 0,
    setFontSizeIdx,
    currentPMode
  }) => {
    const tools = [
      { id: "Pencil" /* Pencil */, label: "\u270E", title: "Pencil" },
      { id: "LargePencil" /* LargePencil */, label: "\u2710", title: "Large Pen" },
      { id: "Bucket" /* Bucket */, label: "\u{1FAA3}", title: "Fill" },
      { id: "Line" /* Line */, label: "\u2571", title: "Line" },
      { id: "Rect" /* Rect */, label: "\u25A1", title: "Rectangle" },
      { id: "Circle" /* Circle */, label: "\u25CB", title: "Circle" },
      { id: "Text" /* Text */, label: "T", title: "Text" },
      { id: "Copy" /* Copy */, label: "\u2750", title: "Copy" },
      { id: "Paste" /* Paste */, label: "\u{1F4CB}", title: "Paste" }
    ];
    const paletteNames = currentPMode === "PMODE1" /* PMODE1 */ ? PALETTE_NAMES_SET_PMODE1[paletteIdx] : PALETTE_NAMES_SET_PMODE4[paletteIdx];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { className: "w-24 bg-[#222] border-r-4 border-black p-2 flex flex-col gap-4 overflow-y-auto custom-scrollbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center text-[10px] mb-1 text-gray-500 uppercase font-bold", children: "Tools" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 gap-1.5", children: tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => {
              setTool(tool.id);
              if (isPermuteActive)
                onTogglePermute();
            },
            title: tool.title,
            className: `retro-button w-8 h-8 flex items-center justify-center text-lg ${currentTool === tool.id && !isPermuteActive ? "bg-yellow-500 text-black" : "bg-gray-300 text-black"}`,
            children: tool.label
          },
          tool.id
        )) })
      ] }),
      currentTool === "Text" /* Text */ && setFontSizeIdx && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-1 bg-black bg-opacity-20 p-1 rounded", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center text-[9px] text-gray-500 uppercase font-bold", children: "Size" }),
        [3, 4, 5].map((size, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setFontSizeIdx(idx),
            className: `text-[10px] py-0.5 border ${fontSizeIdx === idx ? "bg-white text-black" : "bg-gray-700 text-white"}`,
            children: size === 3 ? "3x5" : size === 4 ? "4x6" : "5x7"
          },
          size
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col items-center gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center text-[10px] text-gray-500 uppercase font-bold", children: "Modes" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: onTogglePermute,
            className: `retro-button w-full py-1 text-[10px] font-bold ${isPermuteActive ? "bg-purple-600 text-white" : "bg-gray-300 text-black hover:bg-white"}`,
            children: "PERMUTE"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: onTogglePalette,
            className: "retro-button w-full py-1 text-[10px] font-bold bg-blue-600 text-white hover:bg-blue-500",
            children: "ALT"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-center text-[10px] mb-1 text-gray-500 uppercase font-bold", children: "Colors" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex flex-col gap-1.5", children: palette.map((color, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            onClick: () => setColorIdx(idx),
            className: `w-full h-7 retro-border border-2 border-gray-600 ${currentColorIdx === idx ? "ring-2 ring-white scale-105" : ""}`,
            style: { backgroundColor: color },
            title: paletteNames[idx]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-auto flex flex-col items-center border-t border-gray-700 pt-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            className: "w-10 h-10 retro-border border-2 border-gray-600",
            style: { backgroundColor: palette[currentColorIdx] }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[9px] mt-1 text-gray-400 text-center leading-tight", children: paletteNames[currentColorIdx] })
      ] })
    ] });
  };
  var Sidebar_default = Sidebar;

  // components/Header.tsx
  var import_react = __require("react");
  var import_jsx_runtime2 = __require("react/jsx-runtime");
  var Header = ({
    undo,
    redo,
    canUndo,
    canRedo,
    download,
    clear,
    onCopy,
    onPaste,
    onImport,
    importWeights,
    onWeightChange,
    onWeightCommit,
    palette,
    exportFormat,
    setExportFormat,
    currentPMode,
    setPMode
  }) => {
    const fileInputRef = (0, import_react.useRef)(null);
    const [showExportMenu, setShowExportMenu] = (0, import_react.useState)(false);
    const [showPModeMenu, setShowPModeMenu] = (0, import_react.useState)(false);
    const handleImportClick = () => {
      fileInputRef.current?.click();
    };
    const handleFileChange = (e) => {
      const file = e.target.files?.[0];
      if (file) {
        onImport(file);
        e.target.value = "";
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "relative bg-[#111] border-b-4 border-[#000] p-4 flex items-center justify-between z-50", children: [
      !importWeights && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center gap-4 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            onClick: () => setShowPModeMenu(!showPModeMenu),
            className: "text-3xl font-bold text-yellow-500 tracking-widest drop-shadow-md hover:text-yellow-400 flex items-center gap-2",
            children: [
              currentPMode,
              " \u25BE"
            ]
          }
        ),
        showPModeMenu && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute left-0 top-full mt-2 bg-[#222] border-2 border-[#000] shadow-lg z-50 flex flex-col min-w-[150px]", children: Object.values(PMode).map((mode) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            className: `px-4 py-2 text-left hover:bg-gray-700 text-xl font-bold tracking-widest ${currentPMode === mode ? "text-yellow-500" : "text-white"}`,
            onClick: () => {
              setPMode(mode);
              setShowPModeMenu(false);
            },
            children: mode
          },
          mode
        )) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex-1 mx-4 flex justify-center items-center gap-4 min-w-0 overflow-hidden", children: importWeights && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex-1 flex items-center gap-4 bg-black bg-opacity-40 p-2 px-4 border-x border-gray-800 rounded-lg min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-xs text-blue-400 font-bold uppercase tracking-tighter whitespace-nowrap shrink-0", children: "IMPORT BIAS:" }),
        importWeights.slice(0, palette.length).map((weight, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col items-center flex-1 min-w-[60px] gap-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-2 w-full justify-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-4 h-4 border border-gray-600 rounded-sm shrink-0", style: { backgroundColor: palette[idx] } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-[10px] text-gray-300 font-mono", children: [
              weight > 0 ? "+" : "",
              weight.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              type: "range",
              min: "-3",
              max: "3",
              step: "0.05",
              value: weight,
              onChange: (e) => onWeightChange(idx, parseFloat(e.target.value)),
              onMouseUp: onWeightCommit,
              className: "w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-white"
            }
          )
        ] }, idx))
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex gap-2 shrink-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: undo,
            disabled: !canUndo,
            className: `retro-button px-4 py-1 text-xl ${canUndo ? "bg-gray-200 text-black" : "bg-gray-600 text-gray-400 opacity-50"}`,
            children: "UNDO"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: redo,
            disabled: !canRedo,
            className: `retro-button px-4 py-1 text-xl ${canRedo ? "bg-gray-200 text-black" : "bg-gray-600 text-gray-400 opacity-50"}`,
            children: "REDO"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: clear,
            className: "retro-button px-4 py-1 bg-red-600 text-white text-xl hover:bg-red-500",
            children: "CLEAR"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: onCopy,
            className: "retro-button px-4 py-1 bg-purple-600 text-white text-xl hover:bg-purple-500",
            children: "COPY"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: onPaste,
            className: "retro-button px-4 py-1 bg-purple-600 text-white text-xl hover:bg-purple-500",
            children: "PASTE"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            type: "file",
            ref: fileInputRef,
            className: "hidden",
            accept: "image/png, image/jpeg, image/gif, .c, .asm, .txt, text/plain",
            onChange: handleFileChange
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: handleImportClick,
            className: "retro-button px-4 py-1 bg-blue-600 text-white text-xl hover:bg-blue-500",
            children: "IMPORT"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            onClick: download,
            className: "retro-button px-4 py-1 bg-green-600 text-white text-xl hover:bg-green-500",
            children: "EXPORT"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              onClick: () => setShowExportMenu(!showExportMenu),
              className: "retro-button px-2 py-1 bg-green-800 text-white text-xl hover:bg-green-700 min-w-[60px]",
              children: [
                exportFormat,
                " \u25BE"
              ]
            }
          ),
          showExportMenu && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute right-0 top-full mt-2 bg-[#222] border-2 border-[#000] shadow-lg z-50 flex flex-col min-w-[80px]", children: Object.values(ExportFormat).map((format) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              className: `px-4 py-2 text-left hover:bg-gray-700 text-xl ${exportFormat === format ? "text-yellow-500" : "text-white"}`,
              onClick: () => {
                setExportFormat(format);
                setShowExportMenu(false);
              },
              children: format
            },
            format
          )) })
        ] })
      ] })
    ] });
  };
  var Header_default = Header;

  // components/CanvasEditor.tsx
  var import_react2 = __require("react");

  // fonts.ts
  var font3x5 = {
    width: 3,
    height: 5,
    data: {
      32: [0, 0, 0, 0, 0],
      // Space
      65: [2, 5, 7, 5, 5],
      // A
      66: [6, 5, 6, 5, 6],
      // B
      67: [3, 4, 4, 4, 3],
      // C
      68: [6, 5, 5, 5, 6],
      // D
      69: [7, 4, 6, 4, 7],
      // E
      70: [7, 4, 6, 4, 4],
      // F
      71: [3, 4, 5, 5, 3],
      // G
      72: [5, 5, 7, 5, 5],
      // H
      73: [7, 2, 2, 2, 7],
      // I
      74: [1, 1, 1, 5, 2],
      // J
      75: [5, 5, 6, 5, 5],
      // K
      76: [4, 4, 4, 4, 7],
      // L
      77: [5, 7, 5, 5, 5],
      // M
      78: [5, 5, 5, 7, 5],
      // N
      79: [2, 5, 5, 5, 2],
      // O
      80: [6, 5, 6, 4, 4],
      // P
      81: [2, 5, 5, 6, 1],
      // Q
      82: [6, 5, 6, 5, 5],
      // R
      83: [3, 4, 2, 1, 6],
      // S
      84: [7, 2, 2, 2, 2],
      // T
      85: [5, 5, 5, 5, 7],
      // U
      86: [5, 5, 5, 5, 2],
      // V
      87: [5, 5, 5, 7, 5],
      // W
      88: [5, 5, 2, 5, 5],
      // X
      89: [5, 5, 2, 2, 2],
      // Y
      90: [7, 1, 2, 4, 7],
      // Z
      48: [2, 5, 5, 5, 2],
      // 0
      49: [2, 6, 2, 2, 7],
      // 1
      50: [6, 1, 2, 4, 7],
      // 2
      51: [6, 1, 2, 1, 6],
      // 3
      52: [5, 5, 7, 1, 1],
      // 4
      53: [7, 4, 6, 1, 6],
      // 5
      54: [2, 4, 6, 5, 2],
      // 6
      55: [7, 1, 2, 2, 2],
      // 7
      56: [2, 5, 2, 5, 2],
      // 8
      57: [2, 5, 3, 1, 2],
      // 9
      46: [0, 0, 0, 0, 2],
      // .
      44: [0, 0, 0, 2, 4],
      // ,
      33: [2, 2, 2, 0, 2],
      // !
      63: [6, 1, 2, 0, 2]
      // ?
    }
  };
  var font4x6 = {
    width: 4,
    height: 6,
    data: {
      32: [0, 0, 0, 0, 0, 0],
      // Space
      65: [6, 9, 15, 9, 9, 9],
      // A
      66: [14, 9, 14, 9, 9, 14],
      // B
      67: [6, 9, 8, 8, 9, 6],
      // C
      68: [12, 10, 9, 9, 10, 12],
      // D
      69: [15, 8, 14, 8, 8, 15],
      // E
      70: [15, 8, 14, 8, 8, 8],
      // F
      71: [6, 9, 8, 11, 9, 6],
      // G
      72: [9, 9, 15, 9, 9, 9],
      // H
      73: [14, 4, 4, 4, 4, 14],
      // I
      74: [2, 2, 2, 2, 10, 4],
      // J
      75: [9, 10, 12, 10, 9, 9],
      // K
      76: [8, 8, 8, 8, 8, 15],
      // L
      77: [9, 15, 15, 9, 9, 9],
      // M
      78: [9, 13, 11, 9, 9, 9],
      // N
      79: [6, 9, 9, 9, 9, 6],
      // O
      80: [14, 9, 14, 8, 8, 8],
      // P
      81: [6, 9, 9, 9, 10, 5],
      // Q
      82: [14, 9, 14, 10, 9, 9],
      // R
      83: [6, 9, 4, 2, 9, 6],
      // S
      84: [15, 4, 4, 4, 4, 4],
      // T
      85: [9, 9, 9, 9, 9, 6],
      // U
      86: [9, 9, 9, 9, 10, 4],
      // V
      87: [9, 9, 9, 15, 15, 9],
      // W
      88: [9, 9, 6, 6, 9, 9],
      // X
      89: [9, 9, 6, 4, 4, 4],
      // Y
      90: [15, 2, 4, 8, 8, 15],
      // Z
      48: [6, 9, 11, 13, 9, 6],
      // 0
      49: [4, 12, 4, 4, 4, 14],
      // 1
      50: [6, 9, 2, 4, 8, 15],
      // 2
      51: [14, 1, 6, 1, 9, 6],
      // 3
      52: [2, 6, 10, 15, 2, 2],
      // 4
      53: [15, 8, 14, 1, 1, 14],
      // 5
      54: [6, 8, 14, 9, 9, 6],
      // 6
      55: [15, 1, 2, 4, 4, 4],
      // 7
      56: [6, 9, 6, 9, 9, 6],
      // 8
      57: [6, 9, 9, 7, 1, 6],
      // 9
      46: [0, 0, 0, 0, 0, 4],
      // .
      44: [0, 0, 0, 0, 4, 8],
      // ,
      33: [4, 4, 4, 4, 0, 4],
      // !
      63: [6, 9, 2, 4, 0, 4]
      // ?
    }
  };
  var font5x7 = {
    width: 5,
    height: 7,
    data: {
      32: [0, 0, 0, 0, 0, 0, 0],
      65: [4, 10, 17, 17, 31, 17, 17],
      66: [30, 17, 17, 30, 17, 17, 30],
      67: [14, 17, 16, 16, 16, 17, 14],
      68: [28, 18, 17, 17, 17, 18, 28],
      69: [31, 16, 16, 30, 16, 16, 31],
      70: [31, 16, 16, 30, 16, 16, 16],
      71: [14, 17, 16, 23, 17, 17, 14],
      72: [17, 17, 17, 31, 17, 17, 17],
      73: [14, 4, 4, 4, 4, 4, 14],
      74: [7, 2, 2, 2, 2, 18, 12],
      75: [17, 18, 20, 24, 20, 18, 17],
      76: [16, 16, 16, 16, 16, 16, 31],
      77: [17, 27, 21, 21, 17, 17, 17],
      78: [17, 17, 25, 21, 19, 17, 17],
      79: [14, 17, 17, 17, 17, 17, 14],
      80: [30, 17, 17, 30, 16, 16, 16],
      81: [14, 17, 17, 17, 21, 18, 13],
      82: [30, 17, 17, 30, 20, 18, 17],
      83: [15, 16, 16, 14, 1, 1, 30],
      84: [31, 4, 4, 4, 4, 4, 4],
      85: [17, 17, 17, 17, 17, 17, 14],
      86: [17, 17, 17, 17, 17, 10, 4],
      87: [17, 17, 17, 21, 21, 27, 17],
      88: [17, 17, 10, 4, 10, 17, 17],
      89: [17, 17, 10, 4, 4, 4, 4],
      90: [31, 1, 2, 4, 8, 16, 31],
      48: [14, 17, 19, 21, 25, 17, 14],
      49: [4, 12, 4, 4, 4, 4, 14],
      50: [14, 17, 1, 2, 4, 8, 31],
      51: [31, 2, 4, 2, 1, 17, 14],
      52: [2, 6, 10, 18, 31, 2, 2],
      53: [31, 16, 30, 1, 1, 17, 14],
      54: [6, 8, 16, 30, 17, 17, 14],
      55: [31, 1, 2, 4, 8, 8, 8],
      56: [14, 17, 17, 14, 17, 17, 14],
      57: [14, 17, 17, 15, 1, 2, 12],
      46: [0, 0, 0, 0, 0, 0, 4],
      44: [0, 0, 0, 0, 0, 4, 8],
      33: [4, 4, 4, 4, 4, 0, 4],
      63: [14, 17, 1, 2, 4, 0, 4]
    }
  };
  var getPlaceholder = (w, h) => Array(h).fill((1 << w) - 1);
  var FONTS = [
    font3x5,
    font4x6,
    font5x7
  ];
  function getCharBitmap(font, char) {
    const code = char.toUpperCase().charCodeAt(0);
    return font.data[code] || getPlaceholder(font.width, font.height);
  }

  // components/CanvasEditor.tsx
  var import_jsx_runtime3 = __require("react/jsx-runtime");
  var CanvasEditor = ({
    pixelData,
    commitPixels,
    setPixelsLive,
    currentTool,
    currentColorIdx,
    width,
    height,
    zoom,
    palette,
    fontSizeIdx,
    scrap,
    setScrap
  }) => {
    const canvasRef = (0, import_react2.useRef)(null);
    const overlayRef = (0, import_react2.useRef)(null);
    const [isDrawing, setIsDrawing] = (0, import_react2.useState)(false);
    const [startPoint, setStartPoint] = (0, import_react2.useState)(null);
    const [mousePoint, setMousePoint] = (0, import_react2.useState)({ x: 0, y: 0 });
    const [inputText, setInputText] = (0, import_react2.useState)("");
    const font = FONTS[fontSizeIdx];
    (0, import_react2.useEffect)(() => {
      if (currentTool !== "Text" /* Text */) {
        if (inputText !== "")
          setInputText("");
        return;
      }
      const handleKeyDown = (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey)
          return;
        if (e.key === "Backspace") {
          setInputText((prev) => prev.slice(0, -1));
        } else if (e.key.length === 1) {
          const code = e.key.charCodeAt(0);
          if (code >= 32 && code <= 126) {
            setInputText((prev) => prev + e.key);
          }
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [currentTool, inputText]);
    (0, import_react2.useEffect)(() => {
      const canvas = canvasRef.current;
      if (!canvas)
        return;
      const ctx = canvas.getContext("2d");
      if (!ctx)
        return;
      ctx.clearRect(0, 0, width, height);
      const imageData = ctx.createImageData(width, height);
      for (let i = 0; i < pixelData.length; i++) {
        const colorHex = palette[pixelData[i]] || palette[0] || "#000000";
        const r = parseInt(colorHex.slice(1, 3), 16);
        const g = parseInt(colorHex.slice(3, 5), 16);
        const b = parseInt(colorHex.slice(5, 7), 16);
        const idx = i * 4;
        imageData.data[idx] = r;
        imageData.data[idx + 1] = g;
        imageData.data[idx + 2] = b;
        imageData.data[idx + 3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);
    }, [pixelData, width, height, palette]);
    const bakeText = (0, import_react2.useCallback)((data, text, x, y, colorIdx, activeFont) => {
      const totalWidth = text.length * (activeFont.width + 1) - 1;
      const startX = Math.round(x - totalWidth / 2);
      const startY = Math.round(y - activeFont.height / 2);
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const bitmap = getCharBitmap(activeFont, char);
        const charOffsetX = startX + i * (activeFont.width + 1);
        for (let row = 0; row < activeFont.height; row++) {
          const bits = bitmap[row];
          for (let col = 0; col < activeFont.width; col++) {
            if (bits >> activeFont.width - 1 - col & 1) {
              const px = charOffsetX + col;
              const py = startY + row;
              if (px >= 0 && px < width && py >= 0 && py < height) {
                data[py * width + px] = colorIdx;
              }
            }
          }
        }
      }
    }, [width, height]);
    (0, import_react2.useEffect)(() => {
      const overlay = overlayRef.current;
      if (!overlay)
        return;
      const ctx = overlay.getContext("2d");
      if (!ctx)
        return;
      ctx.clearRect(0, 0, width, height);
      if (currentTool === "Text" /* Text */ && inputText.length > 0) {
        const tempData = new Uint8Array(width * height).fill(255);
        bakeText(tempData, inputText, mousePoint.x, mousePoint.y, currentColorIdx, font);
        const imgData = ctx.createImageData(width, height);
        for (let i = 0; i < tempData.length; i++) {
          if (tempData[i] === 255)
            continue;
          const colorHex = palette[tempData[i]] || palette[0] || "#000000";
          const idx = i * 4;
          imgData.data[idx] = parseInt(colorHex.slice(1, 3), 16);
          imgData.data[idx + 1] = parseInt(colorHex.slice(3, 5), 16);
          imgData.data[idx + 2] = parseInt(colorHex.slice(5, 7), 16);
          imgData.data[idx + 3] = 255;
        }
        ctx.putImageData(imgData, 0, 0);
      }
      if (currentTool === "Paste" /* Paste */ && scrap) {
        const imgData = ctx.createImageData(width, height);
        for (let i = 0; i < imgData.data.length; i += 4)
          imgData.data[i + 3] = 0;
        const startX = Math.round(mousePoint.x - scrap.w / 2);
        const startY = Math.round(mousePoint.y - scrap.h / 2);
        for (let y = 0; y < scrap.h; y++) {
          for (let x = 0; x < scrap.w; x++) {
            const px = startX + x;
            const py = startY + y;
            if (px >= 0 && px < width && py >= 0 && py < height) {
              const colorIdx = scrap.data[y * scrap.w + x];
              const colorHex = palette[colorIdx] || palette[0] || "#000000";
              const targetIdx = (py * width + px) * 4;
              imgData.data[targetIdx] = parseInt(colorHex.slice(1, 3), 16);
              imgData.data[targetIdx + 1] = parseInt(colorHex.slice(3, 5), 16);
              imgData.data[targetIdx + 2] = parseInt(colorHex.slice(5, 7), 16);
              imgData.data[targetIdx + 3] = 180;
            }
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }
      if (currentTool === "Copy" /* Copy */ && isDrawing && startPoint) {
        const left = Math.min(startPoint.x, mousePoint.x);
        const top = Math.min(startPoint.y, mousePoint.y);
        const right = Math.max(startPoint.x, mousePoint.x);
        const bottom = Math.max(startPoint.y, mousePoint.y);
        ctx.strokeStyle = "rgba(255, 255, 0, 0.8)";
        ctx.setLineDash([2, 2]);
        ctx.strokeRect(left, top, right - left + 1, bottom - top + 1);
        ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
        ctx.fillRect(left, top, right - left + 1, bottom - top + 1);
      }
    }, [currentTool, inputText, mousePoint, currentColorIdx, font, palette, width, height, bakeText, scrap, isDrawing, startPoint]);
    const getCanvasPoint = (e) => {
      const canvas = canvasRef.current;
      if (!canvas)
        return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      const x = Math.floor((e.clientX - rect.left) / (rect.width / width));
      const y = Math.floor((e.clientY - rect.top) / (rect.height / height));
      return {
        x: Math.max(0, Math.min(width - 1, x)),
        y: Math.max(0, Math.min(height - 1, y))
      };
    };
    const drawPoint = (data, x, y, colorIdx, size = 1) => {
      if (size === 1) {
        if (x >= 0 && x < width && y >= 0 && y < height)
          data[y * width + x] = colorIdx;
      } else {
        const offset = Math.floor(size / 2);
        for (let dy = -offset; dy <= offset; dy++) {
          for (let dx = -offset; dx <= offset; dx++) {
            const px = x + dx;
            const py = y + dy;
            if (px >= 0 && px < width && py >= 0 && py < height) {
              data[py * width + px] = colorIdx;
            }
          }
        }
      }
    };
    const drawLine = (data, x0, y0, x1, y1, colorIdx, size = 1) => {
      const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;
      while (true) {
        drawPoint(data, x0, y0, colorIdx, size);
        if (x0 === x1 && y0 === y1)
          break;
        const e2 = 2 * err;
        if (e2 > -dy) {
          err -= dy;
          x0 += sx;
        }
        if (e2 < dx) {
          err += dx;
          y0 += sy;
        }
      }
    };
    const drawRect = (data, x0, y0, x1, y1, colorIdx) => {
      const left = Math.min(x0, x1), right = Math.max(x0, x1);
      const top = Math.min(y0, y1), bottom = Math.max(y0, y1);
      for (let x = left; x <= right; x++) {
        drawPoint(data, x, top, colorIdx);
        drawPoint(data, x, bottom, colorIdx);
      }
      for (let y = top; y <= bottom; y++) {
        drawPoint(data, left, y, colorIdx);
        drawPoint(data, right, y, colorIdx);
      }
    };
    const drawCircle = (data, xc, yc, x1, y1, colorIdx) => {
      const r = Math.floor(Math.sqrt(Math.pow(x1 - xc, 2) + Math.pow(y1 - yc, 2)));
      let x = 0, y = r, d = 3 - 2 * r;
      const plot = (x2, y2) => {
        drawPoint(data, xc + x2, yc + y2, colorIdx);
        drawPoint(data, xc - x2, yc + y2, colorIdx);
        drawPoint(data, xc + x2, yc - y2, colorIdx);
        drawPoint(data, xc - x2, yc - y2, colorIdx);
        drawPoint(data, xc + y2, yc + x2, colorIdx);
        drawPoint(data, xc - y2, yc + x2, colorIdx);
        drawPoint(data, xc + y2, yc - x2, colorIdx);
        drawPoint(data, xc - y2, yc - x2, colorIdx);
      };
      while (y >= x) {
        plot(x, y);
        x++;
        if (d > 0) {
          y--;
          d = d + 4 * (x - y) + 10;
        } else {
          d = d + 4 * x + 6;
        }
      }
    };
    const floodFill = (data, startX, startY, newColorIdx) => {
      const targetColorIdx = data[startY * width + startX];
      if (targetColorIdx === newColorIdx)
        return;
      const stack = [[startX, startY]];
      while (stack.length > 0) {
        const [x, y] = stack.pop();
        if (x < 0 || x >= width || y < 0 || y >= height)
          continue;
        if (data[y * width + x] !== targetColorIdx)
          continue;
        data[y * width + x] = newColorIdx;
        stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
      }
    };
    const handleMouseDown = (e) => {
      const pt = getCanvasPoint(e);
      if (currentTool === "Text" /* Text */) {
        if (inputText.length > 0) {
          const newData = new Uint8Array(pixelData);
          bakeText(newData, inputText, pt.x, pt.y, currentColorIdx, font);
          commitPixels(newData);
          setInputText("");
        }
        return;
      }
      if (currentTool === "Paste" /* Paste */) {
        if (scrap) {
          const newData = new Uint8Array(pixelData);
          const startX = Math.round(pt.x - scrap.w / 2);
          const startY = Math.round(pt.y - scrap.h / 2);
          for (let y = 0; y < scrap.h; y++) {
            for (let x = 0; x < scrap.w; x++) {
              const px = startX + x;
              const py = startY + y;
              if (px >= 0 && px < width && py >= 0 && py < height) {
                newData[py * width + px] = scrap.data[y * scrap.w + x];
              }
            }
          }
          commitPixels(newData);
        }
        return;
      }
      setIsDrawing(true);
      setStartPoint(pt);
      if (currentTool === "Pencil" /* Pencil */ || currentTool === "LargePencil" /* LargePencil */) {
        const newData = new Uint8Array(pixelData);
        const size = currentTool === "LargePencil" /* LargePencil */ ? 3 : 1;
        drawPoint(newData, pt.x, pt.y, currentColorIdx, size);
        setPixelsLive(newData);
      } else if (currentTool === "Bucket" /* Bucket */) {
        const newData = new Uint8Array(pixelData);
        floodFill(newData, pt.x, pt.y, currentColorIdx);
        commitPixels(newData);
      }
    };
    const handleMouseMove = (e) => {
      const pt = getCanvasPoint(e);
      setMousePoint(pt);
      if (!isDrawing)
        return;
      if (currentTool === "Pencil" /* Pencil */ || currentTool === "LargePencil" /* LargePencil */) {
        const newData = new Uint8Array(pixelData);
        const size = currentTool === "LargePencil" /* LargePencil */ ? 3 : 1;
        if (startPoint)
          drawLine(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx, size);
        setStartPoint(pt);
        setPixelsLive(newData);
      } else if (currentTool === "Copy" /* Copy */) {
      } else {
        const overlay = overlayRef.current;
        if (!overlay)
          return;
        const ctx = overlay.getContext("2d");
        if (!ctx)
          return;
        ctx.clearRect(0, 0, width, height);
        const tempData = new Uint8Array(pixelData);
        if (startPoint) {
          if (currentTool === "Line" /* Line */)
            drawLine(tempData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
          if (currentTool === "Rect" /* Rect */)
            drawRect(tempData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
          if (currentTool === "Circle" /* Circle */)
            drawCircle(tempData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
        }
        const imgData = ctx.createImageData(width, height);
        for (let i = 0; i < tempData.length; i++) {
          const c = palette[tempData[i]] || palette[0] || "#000000";
          const idx = i * 4;
          imgData.data[idx] = parseInt(c.slice(1, 3), 16);
          imgData.data[idx + 1] = parseInt(c.slice(3, 5), 16);
          imgData.data[idx + 2] = parseInt(c.slice(5, 7), 16);
          imgData.data[idx + 3] = 255;
        }
        ctx.putImageData(imgData, 0, 0);
      }
    };
    const handleMouseUp = (e) => {
      if (!isDrawing)
        return;
      const pt = getCanvasPoint(e);
      if (currentTool === "Copy" /* Copy */ && startPoint) {
        const x1 = Math.min(startPoint.x, pt.x);
        const y1 = Math.min(startPoint.y, pt.y);
        const x2 = Math.max(startPoint.x, pt.x);
        const y2 = Math.max(startPoint.y, pt.y);
        const w = x2 - x1 + 1;
        const h = y2 - y1 + 1;
        if (w > 0 && h > 0) {
          const scrapData = new Uint8Array(w * h);
          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              scrapData[y * w + x] = pixelData[(y1 + y) * width + (x1 + x)];
            }
          }
          setScrap({ data: scrapData, w, h });
        }
      } else if (currentTool === "Pencil" /* Pencil */ || currentTool === "LargePencil" /* LargePencil */) {
        commitPixels(pixelData);
      } else if (currentTool === "Line" /* Line */ || currentTool === "Rect" /* Rect */ || currentTool === "Circle" /* Circle */) {
        const newData = new Uint8Array(pixelData);
        if (startPoint) {
          if (currentTool === "Line" /* Line */)
            drawLine(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
          else if (currentTool === "Rect" /* Rect */)
            drawRect(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
          else if (currentTool === "Circle" /* Circle */)
            drawCircle(newData, startPoint.x, startPoint.y, pt.x, pt.y, currentColorIdx);
        }
        commitPixels(newData);
      }
      const overlay = overlayRef.current;
      if (overlay)
        overlay.getContext("2d")?.clearRect(0, 0, width, height);
      setIsDrawing(false);
      setStartPoint(null);
    };
    const canvasStyle = {
      width: `${width * zoom}px`,
      height: `${height * zoom}px`,
      cursor: "crosshair",
      imageRendering: "pixelated"
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative shadow-2xl retro-border bg-black shrink-0", style: canvasStyle, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("canvas", { ref: canvasRef, width, height, className: "absolute inset-0 z-0 pointer-events-none w-full h-full" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("canvas", { ref: overlayRef, width, height, className: "absolute inset-0 z-10 pointer-events-none w-full h-full" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "div",
        {
          className: "absolute inset-0 z-20 w-full h-full",
          onMouseDown: handleMouseDown,
          onMouseMove: handleMouseMove,
          onMouseUp: handleMouseUp,
          onMouseLeave: handleMouseUp
        }
      )
    ] });
  };
  var CanvasEditor_default = CanvasEditor;

  // components/PermutationView.tsx
  var import_react3 = __require("react");
  var import_jsx_runtime4 = __require("react/jsx-runtime");
  var PermutationView = ({ pixelData, onSelect, onCancel, palette, width, height }) => {
    const permutations = (0, import_react3.useMemo)(() => {
      const results = [];
      const arr = palette.map((_, i) => i);
      const permute = (a, m = []) => {
        if (a.length === 0) {
          results.push(m);
        } else {
          for (let i = 0; i < a.length; i++) {
            const curr = a.slice();
            const next = curr.splice(i, 1);
            permute(curr.slice(), m.concat(next));
          }
        }
      };
      permute(arr);
      return results;
    }, [palette]);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col items-center w-full h-full max-w-6xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex justify-between items-center w-full mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "text-4xl text-yellow-400 drop-shadow-lg uppercase", children: "Color Swap Matrix" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            onClick: onCancel,
            className: "retro-button px-6 py-2 bg-gray-600 text-white text-xl hover:bg-gray-500",
            children: "BACK TO DRAW"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: `grid ${palette.length > 2 ? "grid-cols-4 md:grid-cols-6" : "grid-cols-2"} gap-4 p-4 bg-[#111] retro-border w-full`, children: permutations.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        PermutationIcon,
        {
          mapping: p,
          pixelData,
          onClick: () => onSelect(p),
          palette,
          width,
          height
        },
        idx
      )) })
    ] });
  };
  var PermutationIcon = ({ mapping, pixelData, onClick, palette, width, height }) => {
    const canvasRef = (0, import_react3.useRef)(null);
    (0, import_react3.useEffect)(() => {
      const canvas = canvasRef.current;
      if (!canvas)
        return;
      const ctx = canvas.getContext("2d");
      if (!ctx)
        return;
      const imageData = ctx.createImageData(width, height);
      for (let i = 0; i < pixelData.length; i++) {
        const originalIndex = pixelData[i];
        const mappedIndex = mapping[originalIndex];
        const colorHex = palette[mappedIndex] || palette[0] || "#000000";
        const r = parseInt(colorHex.slice(1, 3), 16);
        const g = parseInt(colorHex.slice(3, 5), 16);
        const b = parseInt(colorHex.slice(5, 7), 16);
        const idx = i * 4;
        imageData.data[idx] = r;
        imageData.data[idx + 1] = g;
        imageData.data[idx + 2] = b;
        imageData.data[idx + 3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);
    }, [pixelData, mapping, palette, width, height]);
    const isTrivial = mapping.every((v, i) => v === i);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "div",
      {
        onClick,
        className: `relative group cursor-pointer retro-border border-2 overflow-hidden hover:scale-105 transition-transform ${isTrivial ? "ring-2 ring-yellow-400" : ""}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "canvas",
            {
              ref: canvasRef,
              width,
              height,
              className: "w-full h-auto block",
              style: { imageRendering: "pixelated" }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 flex items-center justify-center", children: isTrivial && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bg-black bg-opacity-60 text-yellow-400 text-[10px] px-1 absolute top-0 right-0", children: "ORIGINAL" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute bottom-0 left-0 w-full flex justify-around bg-black bg-opacity-80 text-[8px] py-0.5 border-t border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity", children: mapping.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex gap-0.5 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-1.5 h-1.5 rounded-full", style: { backgroundColor: palette[i] } }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "\u279C" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-1.5 h-1.5 rounded-full", style: { backgroundColor: palette[m] } })
          ] }, i)) })
        ]
      }
    );
  };
  var PermutationView_default = PermutationView;

  // App.tsx
  var import_jsx_runtime5 = __require("react/jsx-runtime");
  var App = () => {
    const [currentPMode, setCurrentPMode] = (0, import_react4.useState)("PMODE1" /* PMODE1 */);
    const [currentTool, setCurrentTool] = (0, import_react4.useState)("Pencil" /* Pencil */);
    const [currentColorIdx, setCurrentColorIdx] = (0, import_react4.useState)(3);
    const [paletteIdx, setPaletteIdx] = (0, import_react4.useState)(0);
    const WIDTH = currentPMode === "PMODE1" /* PMODE1 */ ? WIDTH_PMODE1 : WIDTH_PMODE4;
    const HEIGHT = currentPMode === "PMODE1" /* PMODE1 */ ? HEIGHT_PMODE1 : HEIGHT_PMODE4;
    const ZOOM = currentPMode === "PMODE1" /* PMODE1 */ ? ZOOM_PMODE1 : ZOOM_PMODE4;
    const [pixelData, setPixelData] = (0, import_react4.useState)(new Uint8Array(WIDTH_PMODE1 * HEIGHT_PMODE1).fill(0));
    const [history, setHistory] = (0, import_react4.useState)([]);
    const [historyIndex, setHistoryIndex] = (0, import_react4.useState)(-1);
    const [isPermutationMode, setIsPermutationMode] = (0, import_react4.useState)(false);
    const [fontSizeIdx, setFontSizeIdx] = (0, import_react4.useState)(2);
    const [scrap, setScrap] = (0, import_react4.useState)(null);
    const [rawImport, setRawImport] = (0, import_react4.useState)(null);
    const [importWeights, setImportWeights] = (0, import_react4.useState)([0, 0, 0, 0]);
    const [exportFormat, setExportFormat] = (0, import_react4.useState)("PNG" /* PNG */);
    const currentPalette = (0, import_react4.useMemo)(() => {
      return currentPMode === "PMODE1" /* PMODE1 */ ? PALETTES_PMODE1[paletteIdx] : PALETTES_PMODE4[paletteIdx];
    }, [paletteIdx, currentPMode]);
    const paletteRGB = (0, import_react4.useMemo)(() => {
      return currentPalette.map((hex) => ({
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16)
      }));
    }, [currentPalette]);
    (0, import_react4.useEffect)(() => {
      const initialData = new Uint8Array(WIDTH * HEIGHT).fill(0);
      setPixelData(initialData);
      setHistory([initialData]);
      setHistoryIndex(0);
      if (currentPMode === "PMODE4" /* PMODE4 */ && currentColorIdx > 1) {
        setCurrentColorIdx(1);
      } else if (currentPMode === "PMODE1" /* PMODE1 */ && currentColorIdx === 0) {
        setCurrentColorIdx(3);
      }
    }, [currentPMode]);
    const saveToHistory = (0, import_react4.useCallback)((newData) => {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(new Uint8Array(newData));
      if (newHistory.length > 50)
        newHistory.shift();
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }, [history, historyIndex]);
    const commitImportAdjustment = (0, import_react4.useCallback)(() => {
      if (rawImport)
        setRawImport(null);
    }, [rawImport]);
    const undo = (0, import_react4.useCallback)(() => {
      commitImportAdjustment();
      if (historyIndex > 0) {
        const prevData = history[historyIndex - 1];
        setPixelData(new Uint8Array(prevData));
        setHistoryIndex(historyIndex - 1);
      }
    }, [history, historyIndex, commitImportAdjustment]);
    const redo = (0, import_react4.useCallback)(() => {
      commitImportAdjustment();
      if (historyIndex < history.length - 1) {
        const nextData = history[historyIndex + 1];
        setPixelData(new Uint8Array(nextData));
        setHistoryIndex(historyIndex + 1);
      }
    }, [history, historyIndex, commitImportAdjustment]);
    const clearCanvas = (0, import_react4.useCallback)(() => {
      setRawImport(null);
      const cleared = new Uint8Array(WIDTH * HEIGHT).fill(0);
      setPixelData(cleared);
      saveToHistory(cleared);
      if (currentColorIdx === 0) {
        setCurrentColorIdx(3);
      }
    }, [saveToHistory, currentColorIdx, WIDTH, HEIGHT]);
    const commitPixels = (0, import_react4.useCallback)((newData) => {
      setRawImport(null);
      setPixelData(newData);
      saveToHistory(newData);
    }, [saveToHistory]);
    const setPixelsLive = (0, import_react4.useCallback)((newData) => {
      setPixelData(newData);
    }, []);
    const applyPermutation = (0, import_react4.useCallback)((mapping) => {
      setRawImport(null);
      const newData = new Uint8Array(WIDTH * HEIGHT);
      for (let i = 0; i < pixelData.length; i++) {
        newData[i] = mapping[pixelData[i]];
      }
      setPixelData(newData);
      saveToHistory(newData);
      setIsPermutationMode(false);
    }, [pixelData, saveToHistory, WIDTH, HEIGHT]);
    const togglePalette = (0, import_react4.useCallback)(() => {
      setPaletteIdx((prev) => prev === 0 ? 1 : 0);
    }, []);
    const quantize = (0, import_react4.useCallback)((imgData, weights) => {
      const newData = new Uint8Array(WIDTH * HEIGHT);
      const weightMultipliers = weights.map((w) => Math.pow(2, -w));
      const currentPaletteRGB = paletteRGB;
      for (let i = 0; i < imgData.data.length; i += 4) {
        const r = imgData.data[i];
        const g = imgData.data[i + 1];
        const b = imgData.data[i + 2];
        let minIdx = 0, minDistance = Infinity;
        for (let p = 0; p < currentPaletteRGB.length; p++) {
          const pr = currentPaletteRGB[p].r, pg = currentPaletteRGB[p].g, pb = currentPaletteRGB[p].b;
          const distSq = Math.pow(r - pr, 2) + Math.pow(g - pg, 2) + Math.pow(b - pb, 2);
          const adjustedDist = distSq * (weightMultipliers[p] || 1);
          if (adjustedDist < minDistance) {
            minDistance = adjustedDist;
            minIdx = p;
          }
        }
        newData[i / 4] = minIdx;
      }
      return newData;
    }, [paletteRGB, WIDTH, HEIGHT]);
    (0, import_react4.useEffect)(() => {
      if (rawImport) {
        const newData = quantize(rawImport.imageData, importWeights);
        setPixelData(newData);
      }
    }, [rawImport, importWeights, quantize]);
    const handleImport = (0, import_react4.useCallback)((file) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const canvas = document.createElement("canvas");
        canvas.width = WIDTH;
        canvas.height = HEIGHT;
        const ctx = canvas.getContext("2d");
        if (!ctx)
          return;
        ctx.fillStyle = currentPalette[0];
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        const targetAspect = WIDTH / HEIGHT;
        const imgAspect = img.width / img.height;
        let dw, dh, dx, dy;
        if (imgAspect > targetAspect) {
          dw = WIDTH;
          dh = WIDTH / imgAspect;
          dx = 0;
          dy = (HEIGHT - dh) / 2;
        } else {
          dh = HEIGHT;
          dw = HEIGHT * imgAspect;
          dy = 0;
          dx = (WIDTH - dw) / 2;
        }
        ctx.drawImage(img, dx, dy, dw, dh);
        const imgData = ctx.getImageData(0, 0, WIDTH, HEIGHT);
        setImportWeights([0, 0, 0, 0]);
        const initialPixels = quantize(imgData, [0, 0, 0, 0]);
        setRawImport({ imageData: imgData, bgIndex: 0 });
        setPixelData(initialPixels);
        saveToHistory(initialPixels);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result;
          const hexRegex = /(?:0x|\$)?([0-9a-fA-F]{2})/g;
          const matches = [...text.matchAll(hexRegex)];
          const expectedByteCount = currentPMode === "PMODE1" /* PMODE1 */ ? 3072 : 6144;
          const bytes = matches.map((m) => parseInt(m[1], 16)).slice(0, expectedByteCount);
          while (bytes.length < expectedByteCount) {
            bytes.push(0);
          }
          const newData = new Uint8Array(WIDTH * HEIGHT);
          if (currentPMode === "PMODE1" /* PMODE1 */) {
            const inverseMapping = paletteIdx === 0 ? [0, 2, 3, 1] : [0, 1, 2, 3];
            for (let i = 0; i < 3072; i++) {
              const byte = bytes[i];
              for (let p = 0; p < 4; p++) {
                const translatedPixel = byte >> 6 - p * 2 & 3;
                const appPixel = inverseMapping[translatedPixel];
                const pixelIdx = i * 4 + p;
                if (pixelIdx < newData.length)
                  newData[pixelIdx] = appPixel;
              }
            }
          } else {
            for (let i = 0; i < 6144; i++) {
              const byte = bytes[i];
              for (let p = 0; p < 8; p++) {
                const pixel = byte >> 7 - p & 1;
                const pixelIdx = i * 8 + p;
                if (pixelIdx < newData.length)
                  newData[pixelIdx] = pixel;
              }
            }
          }
          setRawImport(null);
          setPixelData(newData);
          saveToHistory(newData);
        };
        reader.readAsText(file);
      };
      img.src = url;
    }, [currentPalette, quantize, saveToHistory, paletteIdx, currentPMode, WIDTH, HEIGHT]);
    const handleWeightChange = (idx, val) => {
      const newWeights = [...importWeights];
      newWeights[idx] = val;
      setImportWeights(newWeights);
    };
    const handleWeightCommit = () => saveToHistory(new Uint8Array(pixelData));
    const handleExport = (0, import_react4.useCallback)(() => {
      if (exportFormat === "PNG" /* PNG */) {
        const canvas = document.createElement("canvas");
        canvas.width = WIDTH;
        canvas.height = HEIGHT;
        const ctx = canvas.getContext("2d");
        if (!ctx)
          return;
        const imageData = ctx.createImageData(WIDTH, HEIGHT);
        for (let i = 0; i < pixelData.length; i++) {
          const colorHex = currentPalette[pixelData[i]] || currentPalette[0] || "#000000";
          const r = parseInt(colorHex.slice(1, 3), 16), g = parseInt(colorHex.slice(3, 5), 16), b = parseInt(colorHex.slice(5, 7), 16);
          const idx = i * 4;
          imageData.data[idx] = r;
          imageData.data[idx + 1] = g;
          imageData.data[idx + 2] = b;
          imageData.data[idx + 3] = 255;
        }
        ctx.putImageData(imageData, 0, 0);
        const link = document.createElement("a");
        link.download = `${currentPMode.toLowerCase()}_artwork.png`;
        link.href = canvas.toDataURL();
        link.click();
      } else {
        const bytes = [];
        if (currentPMode === "PMODE1" /* PMODE1 */) {
          const colorMapping = paletteIdx === 0 ? [0, 3, 1, 2] : [0, 1, 2, 3];
          for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x += 4) {
              let byte = 0;
              for (let p = 0; p < 4; p++) {
                const pixel = pixelData[y * WIDTH + (x + p)];
                const translatedPixel = colorMapping[pixel & 3];
                byte |= translatedPixel << 6 - p * 2;
              }
              bytes.push(byte);
            }
          }
        } else {
          for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x += 8) {
              let byte = 0;
              for (let p = 0; p < 8; p++) {
                const pixel = pixelData[y * WIDTH + (x + p)];
                byte |= (pixel & 1) << 7 - p;
              }
              bytes.push(byte);
            }
          }
        }
        let content = "";
        if (exportFormat === "C" /* C */) {
          content = bytes.map((b) => `0x${b.toString(16).padStart(2, "0")},`).join("\n");
        } else {
          content = bytes.map((b) => ` FCB $${b.toString(16).padStart(2, "0")}`).join("\n");
        }
        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = exportFormat === "C" /* C */ ? `${currentPMode.toLowerCase()}_artwork.c` : `${currentPMode.toLowerCase()}_artwork.asm`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      }
    }, [pixelData, currentPalette, exportFormat, paletteIdx, currentPMode, WIDTH, HEIGHT]);
    const handleCopy = (0, import_react4.useCallback)(async () => {
      const canvas = document.createElement("canvas");
      canvas.width = WIDTH;
      canvas.height = HEIGHT;
      const ctx = canvas.getContext("2d");
      if (!ctx)
        return;
      const imageData = ctx.createImageData(WIDTH, HEIGHT);
      for (let i = 0; i < pixelData.length; i++) {
        const colorHex = currentPalette[pixelData[i]] || currentPalette[0] || "#000000";
        const r = parseInt(colorHex.slice(1, 3), 16), g = parseInt(colorHex.slice(3, 5), 16), b = parseInt(colorHex.slice(5, 7), 16);
        const idx = i * 4;
        imageData.data[idx] = r;
        imageData.data[idx + 1] = g;
        imageData.data[idx + 2] = b;
        imageData.data[idx + 3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);
      canvas.toBlob(async (blob) => {
        if (blob) {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ "image/png": blob })
            ]);
          } catch (err) {
            console.error("Failed to copy: ", err);
          }
        }
      }, "image/png");
    }, [pixelData, currentPalette, WIDTH, HEIGHT]);
    const handlePaste = (0, import_react4.useCallback)(async () => {
      try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imageType = item.types.find((type) => type.startsWith("image/"));
          if (imageType) {
            const blob = await item.getType(imageType);
            const file = new File([blob], "pasted_image.png", { type: imageType });
            handleImport(file);
            return;
          }
          const textType = item.types.find((type) => type === "text/plain");
          if (textType) {
            const blob = await item.getType(textType);
            const file = new File([blob], "pasted_text.txt", { type: textType });
            handleImport(file);
            return;
          }
        }
      } catch (err) {
        console.error("Failed to paste: ", err);
      }
    }, [handleImport]);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col h-full bg-[#1e1e1e] select-none", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        Header_default,
        {
          undo,
          redo,
          canUndo: historyIndex > 0,
          canRedo: historyIndex < history.length - 1,
          download: handleExport,
          clear: clearCanvas,
          onCopy: handleCopy,
          onPaste: handlePaste,
          onImport: handleImport,
          importWeights: rawImport ? importWeights : null,
          onWeightChange: handleWeightChange,
          onWeightCommit: handleWeightCommit,
          palette: currentPalette,
          exportFormat,
          setExportFormat,
          currentPMode,
          setPMode: setCurrentPMode
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("main", { className: "flex flex-1 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          Sidebar_default,
          {
            currentTool,
            setTool: setCurrentTool,
            currentColorIdx,
            setColorIdx: setCurrentColorIdx,
            isPermuteActive: isPermutationMode,
            onTogglePermute: () => setIsPermutationMode(!isPermutationMode),
            onTogglePalette: togglePalette,
            paletteIdx,
            palette: currentPalette,
            fontSizeIdx,
            setFontSizeIdx,
            currentPMode
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex-1 flex items-center justify-center bg-[#333] p-8 overflow-auto custom-scrollbar", children: isPermutationMode ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PermutationView_default, { pixelData, onSelect: applyPermutation, onCancel: () => setIsPermutationMode(false), palette: currentPalette, width: WIDTH, height: HEIGHT }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          CanvasEditor_default,
          {
            pixelData,
            commitPixels,
            setPixelsLive,
            currentTool,
            currentColorIdx,
            width: WIDTH,
            height: HEIGHT,
            zoom: ZOOM,
            palette: currentPalette,
            fontSizeIdx,
            scrap,
            setScrap
          }
        ) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("footer", { className: "h-8 bg-[#000] border-t-2 border-[#444] px-4 flex items-center justify-between text-xs text-gray-400", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          WIDTH,
          " x ",
          HEIGHT,
          " | ",
          currentPMode,
          " | ZOOM: ",
          ZOOM,
          "x | PALETTE: ",
          currentPMode === "PMODE1" /* PMODE1 */ ? paletteIdx === 0 ? "GRYB" : "BCMO" : paletteIdx === 0 ? "BKGR" : "BKBF"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { children: isPermutationMode ? "PERMUTATION MODE" : `${currentTool.toUpperCase()} | COLOR: ${currentColorIdx}` })
      ] })
    ] });
  };
  var App_default = App;

  // index.tsx
  var import_jsx_runtime6 = __require("react/jsx-runtime");
  var rootElement = document.getElementById("root");
  if (!rootElement) {
    throw new Error("Could not find root element to mount to");
  }
  var root = import_client.default.createRoot(rootElement);
  root.render(
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react5.default.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(App_default, {}) })
  );
})();
//# sourceMappingURL=index.js.map
