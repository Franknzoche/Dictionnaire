function search(){
    let text_input = document.getElementById("text").value;
    let resultat = document.getElementById("resultat");

    if (text_input.length != 0){
        
        let url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + text_input ;
        fetch(url).then(Response => Response.json().then(data =>{
            try{
                for(let words of data){
                    let definition = words.meanings[0].definitions[0].definition
                    resultat.innerHTML = "<p class='res'> <span>Definition</span><br>"+ definition+"</p>"
                }

            }catch(error){
                resultat.innerHTML = "<p class='res'>please enter valid word</p>"        
            }
        }))

    } else{
        resultat.innerHTML = "<p class='res'>please fill in this field</p>"
    }
}