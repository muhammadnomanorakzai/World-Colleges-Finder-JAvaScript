//  api calling through async
// this is simple method to call api through async

//   async function ApiCalling() {
//    try {
//       let res = await fetch("https://jsonplaceholder.typicode.com/users/1")
//     console.log(res);
//     let data = await res.json();
//     console.log(data);
//    } catch (error) {
//     console.log(error);
    
//    }
  
//   }


//   ApiCalling();


//   same api call through axios


//   async function  API() {
    
//          try {
//              let res = await axios.get("https://jsonplaceholder.typicode.com/users");
//      console.log(res);
//          } catch (error) {
//             console.log(error);
            
//          }
//   }

//   API();

  // to show api on the screen 

// let btn = document.querySelector("button");
// let p = document.querySelector("#username");

// let currentuser = 0;
// let user = [];

// Fetch users from API
// async function ApiCalling() {
//   try {
//     let res = await axios.get("https://jsonplaceholder.typicode.com/users");
//     user = res.data;   // store data in global array
//   } catch (error) {
//     console.log(error);
//     user = [];
//   }
// }

// // Button click → show next user
// btn.addEventListener("click", async () => {
//   if (user.length > 0) {
//     p.innerText = user[currentuser].username;
//     currentuser++;

//     if (currentuser >= user.length) {
//       currentuser = 0; // reset after last user
//     }
//   } else {
//     p.innerText = "User Not found";
//   }
// });

// // Call API on page load
// ApiCalling();



//   let btn = document.querySelector("button");

   
//    async function ImageApi() {
//     try {
//          let image = await axios.get("https://dog.ceo/api/breeds/image/random");

//    return image.data.message;
//     } catch (error) {
//         console.log(error);   
//     }
//    }

//   btn.addEventListener("click" , async () =>{
//       let link = await ImageApi();
//        console.log(link);
       
//       let img = document.querySelector("#result");
//       img.setAttribute("src" , link)
      
//   })

//    add header and accept .....


    //   async function DadJokes() {
    //     try {
    //         const config = {headers : {Accept : "Application/json"}}
    //         let jokes = await axios.get("https://icanhazdadjoke.com/" , config);
    //     console.log(jokes.data);
    //     } catch (err) {
    //         console.log(err);
            
    //     }
    //   }
    //   DadJokes();


      let btn = document.querySelector("button");
      let url = "http://universities.hipolabs.com/search?name=";

      btn.addEventListener("click" , async () =>{
         let country = document.querySelector("input").value;
         console.log(country);
         let colArr = await collegesApi(country);
         show(colArr);
      })

        function show(colArr){
            let list = document.querySelector("#list")
            list.innerText = "";
            for (col  of colArr) {
                console.log(col.name);
                
              let li = document.createElement("li");
              li.innerText = col.name;
              list.appendChild(li);  
                
            }
        }
      async function collegesApi(country) {
        try {
             let response = await axios.get(url + country );
           return response.data;
        } catch (error) {
            console.log(error);
            return [];
        }
          
           

      }