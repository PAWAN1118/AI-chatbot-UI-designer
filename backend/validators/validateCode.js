const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

const allowedComponents = [
  "Button",
  "Card",
  "Input",
  "Table",
  "Modal",
  "Sidebar",
  "Navbar",
  "Chart"
];

module.exports = function validateCode(code) {
  try {
    const ast = parser.parse(code, {
      sourceType: "module",
      plugins: ["jsx"]
    });

    let hasGeneratedComponent = false;

    traverse(ast, {
      // ✅ Ensure function GeneratedComponent exists
      FunctionDeclaration(path) {
        if (path.node.id.name === "GeneratedComponent") {
          hasGeneratedComponent = true;
        }
      },

      // ✅ Validate JSX usage
      JSXOpeningElement(path) {
        const name = path.node.name.name;

        if (!allowedComponents.includes(name)) {
          throw new Error(`Component "${name}" is not allowed.`);
        }
      },

      // ❌ Block inline styles
      JSXAttribute(path) {
        if (path.node.name.name === "style") {
          throw new Error("Inline styles are not allowed.");
        }

        if (path.node.name.name === "className") {
          throw new Error("Custom className styling is not allowed.");
        }
      },

      // ❌ Block imports
      ImportDeclaration() {
        throw new Error("Imports are not allowed.");
      }
    });

    if (!hasGeneratedComponent) {
      throw new Error("GeneratedComponent function is required.");
    }

    return true;

  } catch (err) {
    throw new Error(`Validation Failed: ${err.message}`);
  }
};
