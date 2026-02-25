import { Bejegyzes } from "./Bejegyzes";

var lista = [
  { title: "Autók", content: "Az autó (elnevezése az automobile rövidítése, a görög auto-: ön- előtagból és a latin mobilis: mozgó, mozgatható szóból származik) olyan földön közlekedő, kerekeken guruló, emberek közlekedésére alkalmas jármű, amely saját hajtóművel önerőből képes mozogni, nem egy másik jármű, ember vagy állat mozgatja." , color: "#F54927"},
  { title: "Órák", content: "Az óra az idő mérésének és kijelzésének eszköze.", color: "#27F5F5"}
]

async function megjelenit() {
  const tablazat = document.getElementById("tablazat")
  
  for(const bej of lista){

    const articles = document.createElement("article")
    const titleH = document.createElement("h2")
    const contentP = document.createElement("p")
    titleH.textContent = bej.title;
    contentP.textContent = bej.content;
    articles.style.color = bej.color;

    articles.appendChild(titleH)
    articles.appendChild(contentP)

    tablazat?.appendChild(articles)

  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("formbekuld")?.addEventListener('submit', async (e) => {
      e.preventDefault()
      try{
        const titleInput = document.getElementById("title") as HTMLInputElement;
        const contentInput = document.getElementById("content") as HTMLInputElement;
        const colorInput = document.getElementById("color") as HTMLInputElement;

        const bejegyzes = new Bejegyzes(
          titleInput.value,
          contentInput.value,
          colorInput.value
        )

        lista.push(bejegyzes)

        titleInput.value = "";
        contentInput.value = "";
        colorInput.value = "";
      }
      catch (ex) {
      if (ex instanceof Error) {
        document.getElementById('hibauzenet')!.textContent = ex.message;
      }
    }

  })
   
  megjelenit()


})