import { useState, useEffect } from "react"
import { FaDownload } from "react-icons/fa";


export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imageUrl: "",
    allMemes: []
  })

  useEffect(() => {
    fetch("https://api.memegen.link/templates/")
      .then(res => res.json())
      .then(data => {
        const memeImages = data.map(item => item.blank)

        setMeme(prev => ({
          ...prev,
          allMemes: memeImages,
          imageUrl: memeImages[0]
        }))
      })
      .catch(err => console.error(err))
  }, [])

  function handleChange(e) {
    const { name, value } = e.target

    setMeme(prev => ({
      ...prev,
      [name]: value
    }))
  }
function downloadMeme() {
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")
  const image = new Image()

  image.crossOrigin = "anonymous"
  image.src = meme.imageUrl

  image.onload = () => {
    canvas.width = image.width
    canvas.height = image.height

    ctx.drawImage(image, 0, 0)


    ctx.font = "40px Impact"
    ctx.fillStyle = "white"
    ctx.strokeStyle = "black"
    ctx.lineWidth = 3
    ctx.textAlign = "center"


    ctx.fillText(
      meme.topText.toUpperCase(),
      canvas.width / 2,
      50
    )
    ctx.strokeText(
      meme.topText.toUpperCase(),
      canvas.width / 2,
      50
    )


    ctx.fillText(
      meme.bottomText.toUpperCase(),
      canvas.width / 2,
      canvas.height - 20
    )
    ctx.strokeText(
      meme.bottomText.toUpperCase(),
      canvas.width / 2,
      canvas.height - 20
    )

    const link = document.createElement("a")
    link.download = "meme.png"
    link.href = canvas.toDataURL("image/png")
    link.click()
  }
}


  function handleClick() {
    if (meme.allMemes.length === 0) return

    const randomIndex = Math.floor(
      Math.random() * meme.allMemes.length
    )

    setMeme(prev => ({
      ...prev,
      imageUrl: prev.allMemes[randomIndex]
    }))
  }

  return (

    <main className="container">
      <div className="form">
        <input
          type="text"
          placeholder="Top text"
          name="topText"
          value={meme.topText}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Bottom text"
          name="bottomText"
          value={meme.bottomText}
          onChange={handleChange}
        />

        <button onClick={handleClick}>
          Get a new meme image 🖼
        </button>
      </div>

      {meme.imageUrl && (
        <div className="meme">
          <img src={meme.imageUrl} alt="Meme" />

          <span className="meme-text top">
            {meme.topText}
          </span>

          <span className="meme-text bottom">
            {meme.bottomText}
          </span>
        </div>
      )}
      <div className="downloaddiv">
        <button className="downloadbtn" onClick={downloadMeme}>Download Meme <FaDownload/> </button>
      </div>
    </main>
  )
}
