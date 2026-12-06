import fs from "fs";

export async function cekprivate(){
    try{
        const res = JSON.parse(fs.readFileSync('./src/person/private.json', 'utf-8'));
        return res?.condition;
    }catch(err){
        console.error(err)
    }
}
export async function cekadmin(){
    try{
        const res = JSON.parse(fs.readFileSync('./src/person/admin.json', 'utf-8'));
        return res?.condition;
    }catch(err){
        console.error(err)
    }
}

export async function cekown(){
    try{
        const res = JSON.parse(fs.readFileSync('./src/person/own.json', 'utf-8'));
        return res?.condition;
    }catch(err){
        console.error(err)
    }
}