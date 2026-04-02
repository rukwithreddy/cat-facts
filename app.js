let url = "https://catfact.ninja/fact";
const config = {headers:{Accept:"application/json"}}
async function getFacts() {
    try {
        let res = await axios.get(url,config);
        // Update the paragraph with the cat fact
        return res.data.fact;
    } catch (err) {
        return "Failed to load cat fact.";
    }
}

let btn = document.querySelector("#generate-btn");
btn.addEventListener("click", async () => {
    let fact = await getFacts();
    console.log(fact);
    document.getElementById("cat-fact").innerText = fact;
}); 