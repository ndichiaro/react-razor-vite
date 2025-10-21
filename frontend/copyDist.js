import { rm, cp } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const wwwrootPath = join(__dirname, "..", "backend", "ReactRazorTemplate", "wwwroot");
const distPath = join(__dirname, "dist");
const indexHtmlPath = join(wwwrootPath, "index.html");

rm(wwwrootPath, { recursive: true, force: true }, (err) => { 
    if (err && err.code !== 'ENOENT') {
        console.error("Error removing wwwroot folder:", err);
        return;
    }
    console.info("wwwroot folder removed");
     
    cp(distPath, wwwrootPath, { recursive: true }, (err) => { 
        if (err) {
            console.error("Error copying dist folder:", err);
            return;
        }
        
        console.info("Assets successfully copied.");

        rm(indexHtmlPath, { force: true }, (err) => { 
            if (err && err.code !== 'ENOENT') {
                console.error("Error removing index.html:", err);
                return;
            }
            console.info("index.html removed"); 
        });
    });
});