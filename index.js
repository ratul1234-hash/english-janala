const createElement = (arr)=>{
   const htmlElement = arr.map(el => `<span class="btn">${el}</span>`)
   return (htmlElement.join(' '))
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const managespin = (status) =>{
  if(status==true){
    document.getElementById('spinner').classList.remove('hidden')
    document.getElementById('word-container').classList.add('hidden')
  }
  else{
      document.getElementById('word-container').classList.remove('hidden')
    document.getElementById('spinner').classList.add('hidden')

  }
}



const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") // promise of response
    .then((res) => res.json()) // promise of json data
    .then((json) => displayLesson(json.data));
};

const removeActive = ()=>{
  const lessonbutton = document.querySelectorAll('.lesson-btn')
  // console.log(lessonbutton)
  lessonbutton.forEach(btn=> btn.classList.remove('active'))
}

const loadLevelWord = (id) => {
  managespin(true)
    
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url)

    fetch(url)
    .then(res => res.json())
    .then(data => {
      removeActive()  
      // remove all (active) class 
      const clickBtn = document.getElementById(`lesson-btn-${id}`)
      
      clickBtn.classList.add('active')
      // add active class
      displayLevelWord(data.data)

    })

}

// {
//     "word": "Hesitate",
//     "meaning": "দ্বিধা করা",
//     "pronunciation": "হেজিটেট",
//     "level": 2,
//     "sentence": "Don't hesitate to ask questions in class.",
//     "points": 2,
//     "partsOfSpeech": "verb",
//     "synonyms": [
//         "pause",
//         "waver",
//         "doubt"
//     ],
//     "id": 8
// }

const loadwordDetail = async(id)=>{
  const url = `https://openapi.programming-hero.com/api/word/${id}`
  // console.log(url)
  const res = await fetch(url)
  const details = await res.json()
   displayWordDetails(details.data)

}

const displayWordDetails=(word)=>{
  console.log(word)
  const detailbox = document.getElementById('details-container')

  detailbox.innerHTML = `
  <div class="">
        <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>    :${word.pronunciation})</h2>
      </div>
      <div class="">
        <h2 class="font-bold">Meaning</h2>
        <p>${word.meaning}</p>
      </div>  
      <div class="">
        <h2 class="font-bold">Example</h2>
        <p>${word.sentence}.</p>
      </div>
      <div class="">
        <h2 class="font-bold">সমার্থক শব্দ গুলো</h2>

        <div class="">${createElement(word.synonyms)}</div>
       
      
      </div>
  `
  
  

  document.getElementById('word_modal').showModal()

}

const displayLevelWord =(words) =>{

    const wordcontainer = document.getElementById('word-container')
    wordcontainer.innerHTML = ''

    if(words.length == 0){
      wordcontainer.innerHTML = `
        <div class="text-center font-bangla col-span-full space-y-6">
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-xl font-medium text-gray-400 rounded-xl  py-10">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="font-bold text-4xl ">নেক্সট Lesson এ যান</h2>
      </div>
       
      `
      managespin(false)
      return
    }

//     {
//     "id": 8,
//     "level": 2,
//     "word": "Hesitate",
//     "meaning": "দ্বিধা করা",
//     "pronunciation": "হেজিটেট"
// }

    words.forEach(word=>{
        // console.log(word)
        const card = document.createElement('div')
        card.innerHTML = `
         <div class="bg-white rounded-xl text-center shadow-sm py-10 px-5 space-y-4">
            <h1 class="font-bold text-2xl">${word.word ? word.word: "Not available"}</h1>
            <p class="font-semibold">meaning /pronunciation</p>
            <div class="text-2xl font-medium font-bangla">"${word.meaning ? word.meaning : "Not available"} / ${word.pronunciation ? word.pronunciation : "Not available"}"</div>
            <div class="flex justify-between items-center">
                <button onclick="loadwordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `
        wordcontainer.append(card)
    })

    managespin(false)

}


const displayLesson = (lessons) => {
  //   1. get the container & empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  //   2. get into evey lessons
  for (let lesson of lessons) {
    //         3. create Element
    // console.log(lesson);
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
                  <button id="lesson-btn-${lesson.level_no}" onclick= "loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i>Lesson -${lesson.level_no}</button>
    `;

    //         4. append into container

    levelContainer.append(btnDiv);
  }
};

loadLessons()

document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
  .then(res=> res.json())
  .then(data => {
     const allwords = data.data;
     const filterwords = allwords.filter(word=>word.word.toLowerCase().includes(searchValue))
    displayLevelWord(filterwords)
  })

 

})
