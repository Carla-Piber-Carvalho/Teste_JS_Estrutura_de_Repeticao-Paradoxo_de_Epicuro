const ent = require("readline-sync");
var fala = false;

function pergunta(resposta){
    resposta = resposta.toLowerCase();

    if (resposta == "a") return 1;
    if (resposta == "b") return 2;
    if (resposta == "c") return 3;
    return false;
};

do{
    fala = ent.question("O mal existe?\na)sim\nb)não\n");
    if(pergunta(fala) == 1){
        fala = ent.question("Deus sabe que o mal existe?\na)sim\nb)não\n");
        break;
    }else{
        console.log("Resposta inválida — o mal é um fato. Tente novamente.\n");
    }
}while(true);

do{
    if(pergunta(fala) == 1){
        fala = ent.question("Deus pode acabar com o mal?\na)sim\nb)não\n");
        break;
    }else if(pergunta(fala) == 2){
        console.log("Então ele não é onisciente.");
        fala = false;
        break;
    }
}while(true);

do{
    if(pergunta(fala) == 1){
        fala = ent.question("Deus quer acabar com o mal?\na)sim\nb)não\n");
        break;
    }else if (pergunta(fala) == 2){
        console.log("Então ele não é onipotente.");
        fala = false;
        break;
    }
} while(true);

do{
    if(pergunta(fala) == 1){
        fala = ent.question("Então por que o mal existe? \na)Livre arbítrio\nb)Satã\nc)Para nos testar\n");
        break;
    }else if (pergunta(fala) == 2){
        console.log("Então ele não é bom.");
        fala = false;
        break;
    }
}while(true);

do{
    if(pergunta(fala) == 1){
        fala = ent.question("Deus podia ter criado um universo com livre arbítrio e sem mal?\na)sim\nb)não\n");
        break;
    }else if(pergunta(fala) == 2){
        console.log("Se ele é onipotente e bondoso, teria destruído Satã.");
        fala = false;
        break;
    }else if(pergunta(fala) == 3){
        console.log("Se ele é onisciente, já sabe o resultado e não precisa nos testar.");
        fala = false;
        break;
    }
}while(true);

if(pergunta(fala) == 1){
    console.log("Então ele não é bom.");
}else if (pergunta(fala) == 2){
    console.log("Então ele não é onipotente.");
};