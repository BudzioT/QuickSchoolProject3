 import 'bootstrap/dist/css/bootstrap.css';
import { useState } from 'react';

export default function Gallery() {
    var obj = [
        {id: 0, alt: "Mak", filename: "obraz1.jpg", category:1, downloads: 35},
        {id: 1, alt:"Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43},
        {id: 2, alt:"Dalmatyńczyk", filename: "obraz3.jpg", category:2, downloads: 2},
        {id: 3, alt:"Świnka morska", filename: "obraz4.jpg", category:2, downloads: 53},
        {id: 4, alt:"Rotwailer", filename: "obraz5.jpg", category:2, downloads: 43},
        {id: 5, alt:"Audi", filename: "obraz6.jpg", category:3, downloads: 11},
        {id: 6, alt:"kotki", filename: "obraz7.jpg", category:2, downloads: 22},
        {id: 7, alt:"Róża", filename: "obraz8.jpg", category:1, downloads: 33},
        {id: 8, alt:"Świnka morska", filename: "obraz9.jpg", category:2, downloads: 123},
        {id: 9, alt:"Foksterier", filename: "obraz10.jpg", category:2, downloads: 22},
        {id: 10, alt:"Szczeniak", filename: "obraz11.jpg", category:2, downloads: 12},
        {id: 11, alt:"Garbus", filename: "obraz12.jpg", category:3, downloads: 321}
    ];

    var [photosVisibility, setPhotosVisibility] = useState([true, true, true]);

    var [photos, setPhotos] = useState(obj);
    var mappedFilteredPhotos = photos.filter((photo) => photosVisibility[photo.category - 1]).map((photo) => (
        <Photo key={photo.id} imgSource={"./assets/" + photo.filename} alt={photo.alt} category={photo.category} downloadCount={photo.downloads} 
            downloadClick={() => {handleDownload(photo.id)}} />
    ));


    function handleDownload(id) {
        setPhotos(prevPhotos => prevPhotos.map(photo => photo.id === id ? {...photo, downloads: photo.downloads + 1} : photo));
    }
    
    function handleVisibilityChange(category) {
        let newVisiblity = [...photosVisibility];
        newVisiblity[category - 1] = !newVisiblity[category - 1];
        setPhotosVisibility(newVisiblity);
    }


    return (
        <>
            <h1>Kategorie zdjęć</h1>
            <div>
                <div className="form-switch form-check-inline">
                    <input className="form-check-input" type="checkbox" id="flowers" checked={photosVisibility[0]} onChange={() => {handleVisibilityChange(1)}} />
                    <label htmlFor="flowers">Kwiaty</label>
                </div>
                <div className="form-switch form-check-inline">
                    <input className="form-check-input" type="checkbox" id="animals" checked={photosVisibility[1]} onChange={() => {handleVisibilityChange(2)}} />
                    <label htmlFor="animals">Zwierzęta</label>
                </div>
                <div className="form-switch form-check-inline">
                    <input className="form-check-input" type="checkbox" id="cars" checked={photosVisibility[2]} onChange={() => {handleVisibilityChange(3)}} />
                    <label htmlFor="cars">Samochody</label>
                </div>
            </div>

            <div className='flex'>
                 {mappedFilteredPhotos}
            </div>
        </>
    );
}

function Photo({imgSource, alt, downloadCount, category, downloadClick}) {
    return (
        <div>
            <img src={imgSource} alt={alt} className='photo' />
            <h4>{downloadCount} Pobrań</h4>
            <input type='button' className='btn btn-success' onClick={downloadClick} value='Pobierz' />
        </div>
    );
}