import css from 'rollup-plugin-import-css';
import { nodeResolve } from '@rollup/plugin-node-resolve';

export default {
    input: "src/index.js",
    output: {
        dir: "docs",
        format: "iife"
    },
    plugins: [css({ output: 'index.css', inject: false }), nodeResolve()]
}