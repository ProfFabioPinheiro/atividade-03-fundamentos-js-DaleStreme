const nome = "Dalessandro"

function verHorario(hora){
   if(hora >= 0 && hora < 24){
    if(hora > 5 && hora < 12){
        return "Bom dia " + nome 
    }else if (hora > 12 && hora < 18 ){
        return "Boa tarde " + nome
    }else{
        return "Boa noite " + nome
   
   }
   }
    
}
   

console.log(verHorario(19));