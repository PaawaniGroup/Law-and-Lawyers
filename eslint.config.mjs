import next from "eslint-config-next";

const config = [...next, { ignores: [".next/**", ".next-test/**", ".data/**", "node_modules/**", "scripts/**", "next-env.d.ts"] }];
export default config;
