import { useRef, useState } from 'react';
import './science-fiction-music.css';
const photos = [
 ['opening.jpg', 'Exhibition opening · Group photograph'],
 ['vr-experience.jpg', 'Guiding a visitor through the VR work'],
 ['picture-book.jpg', 'The illustrated story on display'],
 ['gallery-talk.jpg', 'Introducing the exhibition · Gallery conversation'],
 ['fuchun-display.jpg', 'Dwelling in the Fuchun Mountains · VR work introduction'],
];
const tracks = [
 {title: 'Iron Shell, Returning to the Abyss', file: 'iron-shell.mp3'},
 {title: 'Letters Home from a Starship', file: 'starship-letters.mp3'},
];
export default function ScienceFictionMusic() {
 const [photo, setPhoto] = useState(0);
 const players = useRef([]);
 const move = step => setPhoto(current => (current + step + photos.length) % photos.length);
 return <>
 <article className="steel-exhibition" id="exhibitions">
  <div className="steel-copy">
   <p className="project-type">Exhibition & public engagement · 2026</p>
   <h2>Interstellar<br /><em>Steel City</em></h2>
   <p className="steel-subtitle">A Science-Fiction Exhibition by Young Artists</p>
   <p>I participated in organising and exhibiting in this young artists’ science-fiction exhibition at Shougang Park in Beijing’s Shijingshan District. Set within an industrial heritage site, the exhibition brought together moving images, music, virtual reality, interactive installations, and science communication.</p>
   <p>The exhibition presented outcomes of a Beijing Normal University-led research project on a full-process service platform for science-fiction audiovisual digital content, supported by the Beijing Municipal Science & Technology Commission and the Administrative Commission of Zhongguancun Science Park.</p>
   <p>My contributions spanned three creative categories: an illustrated science picture book, the collaborative VR work <i>Stepping into Dwelling in the Fuchun Mountains: A Landscape Journey through History and Nature</i>, and two AI-assisted science-fiction music works.</p>
   <div className="steel-work-links"><a href="#picture-book">Picture book</a><a href="#practice">VR work</a><a href="#sci-fi-music">Listen to the music</a></div>
  </div>
  <div className="steel-album" role="region" aria-label="Exhibition photographs" tabIndex={0} onKeyDown={e => {
   if (e.target.tagName === 'BUTTON') return;
   if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1);}
  }}>
   <figure><div className="steel-photo-stage"><img src={'/exhibition-' + photos[photo][0]} alt={photos[photo][1]} width="1800" height="1200" /></div><figcaption aria-live="polite">{photos[photo][1]}</figcaption></figure>
   <div className="steel-album-controls"><button onClick={() => move(-1)} aria-label="Previous exhibition photograph">Previous</button><span aria-live="polite">{photo + 1} / 5</span><button onClick={() => move(1)} aria-label="Next exhibition photograph">Next</button></div>
  </div>
 </article>
 <article className="sf-music" id="sci-fi-music">
  <header className="sf-music-header"><div><p className="project-type">Science-fiction music · AI-assisted creation</p><h2>Worlds imagined<br /><em>through sound.</em></h2></div><div><p className="steel-subtitle">Science-Fiction Music</p><p>Two music works by Jinqiu Guo, presented in the immersive listening area of <i>Interstellar Steel City</i>. Sound becomes a medium for science-fiction storytelling alongside my work in images and virtual environments.</p><p className="sf-listen-note">Select a track to listen. Playback begins only when you press play.</p></div></header>
  <div className="sf-track-list">{tracks.map((track, index) => <section className="sf-track" key={track.file} aria-labelledby={'sf-track-' + index}>
   <div className="sf-track-title"><h3 id={'sf-track-' + index}>{track.title}</h3><small>Jinqiu Guo · AI-assisted science-fiction music</small></div>
   <div className="sf-track-player"><audio ref={el => {players.current[index] = el;}} controls preload="metadata" aria-label={'Play ' + track.title} onPlay={() => players.current.forEach((player, other) => {if (other !== index) player?.pause();})}><source src={'/music-' + track.file} type="audio/mpeg" />Your browser does not support audio playback.</audio><a href={'/music-' + track.file} target="_blank" rel="noopener noreferrer">Open audio</a></div>
  </section>)}</div>
 </article>
 </>;
}
