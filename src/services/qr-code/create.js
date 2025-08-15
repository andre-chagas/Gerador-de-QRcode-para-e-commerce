import prompt from "prompt"; 
import promptSchemaQRCode from "../../prompts/prompt-schema-qrcode.js";
import handle from "./handle.js"; 


async function createQRCode() {
    prompt.get(PromptSchemaQRCode, handle);

    prompt.start();
}

export default createQRCode;