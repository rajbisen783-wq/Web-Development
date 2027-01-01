import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

//--------------------CJS Module--------------------
const Product = require("./product.js");
// const {createProduct, updateProduct} = require("./product");
const {createUser, updateUser} = require("./user.js");

Product.createProduct();
Product.updateProduct();

//--------------------ES Module--------------------
import raj, {deleteChat, readMsg} from "./chat.js"
raj.chat();

// console.log(__dirname);
// console.log(__filename);

console.log(import.meta.dirname);
console.log(import.meta.filename);