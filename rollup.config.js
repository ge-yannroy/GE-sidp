import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';

export default {
    input: 'src/components/index.js',
    output: [{
        dir: '${resources.directory}${output.directory}',
        format: 'es',
        plugins: [terser()]
    }],
    plugins: [
        resolve()
    ]
};
