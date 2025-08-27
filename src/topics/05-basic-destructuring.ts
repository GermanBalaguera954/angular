interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}


const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'My way',
    details: {
        author: "Ed Sheeran",
        year: 2015
    }
}


export { };

// Destructuring  of objects
const { song, songDuration, audioVolume, details } = audioPlayer;
const { author } = details;
console.log('Song: ', song);
console.log('Duration: ', songDuration);
console.log('Volume: ', audioVolume);
console.log('Author: ', author);
console.log('Details: ', details);
console.log('Details: ', audioPlayer.details.author);
console.log('Details: ', audioPlayer.details.year);

// Destructuring of arrays
const dbz: string[] = ['Goku', 'Vegeta', 'Trunks'];
const [p1, p2, p3] = dbz;
console.log('Personaje 1: ', p1);
console.log('Personaje 2: ', p2);
console.log('Personaje 3: ', p3);
const [, , p4] = dbz;
console.log('Personaje 4: ', p4);
const [, p5,] = dbz;
console.log('Personaje 5: ', p5);