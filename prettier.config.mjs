import jsdoc from "@homer0/prettier-plugin-jsdoc";
import sortImports from "@ianvs/prettier-plugin-sort-imports";

const apiPath = "/api(?:/|$)|Api(?:\\.[cm]?[jt]sx?)?$";
const modelPath = "/models(?:/|$)|Models(?:\\.[cm]?[jt]sx?)?$";

export default {
  plugins: [
    {
      ...jsdoc,
      options: { ...sortImports.options, ...jsdoc.options },
      parsers: {
        ...jsdoc.parsers,
        // Both plugins replace the parser. Run import sorting before JSDoc parsing.
        typescript: {
          ...jsdoc.parsers.typescript,
          preprocess: sortImports.parsers.typescript.preprocess,
        },
        babel: {
          ...jsdoc.parsers.babel,
          preprocess: sortImports.parsers.babel.preprocess,
        },
      },
    },
  ],
  importOrder: [
    "(^|/)BaseApi(?:\\.[cm]?[jt]sx?)?$",
    "(^|/)RequestBuilder(?:\\.[cm]?[jt]sx?)?$",
    "<THIRD_PARTY_MODULES>",
    `^[.](?!.*(?:${apiPath}|${modelPath}))`,
    "",
    `^[.].*(?:${apiPath})`,
    "",
    `^[.].*(?:${modelPath})`,
  ],
};
