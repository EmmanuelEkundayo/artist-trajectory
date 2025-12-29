// Artist data with trajectory predictions
const artistsData = [
    {
        "rank": 1,
        "artist": "Billie Eilish",
        "trimmedAvg": 537.41,
        "median": 484.24,
        "skewness": 0.84,
        "totalTracks": 79,
        "trimmedTracks": 63
    },
    {
        "rank": 2,
        "artist": "Harry Styles",
        "trimmedAvg": 491.0,
        "median": 399.77,
        "skewness": 1.8,
        "totalTracks": 37,
        "trimmedTracks": 29
    },
    {
        "rank": 3,
        "artist": "Bad Bunny",
        "trimmedAvg": 334.44,
        "median": 251.87,
        "skewness": 0.82,
        "totalTracks": 270,
        "trimmedTracks": 216
    },
    {
        "rank": 4,
        "artist": "Olivia Rodrigo",
        "trimmedAvg": 270.23,
        "median": 130.75,
        "skewness": 1.79,
        "totalTracks": 57,
        "trimmedTracks": 45
    },
    {
        "rank": 5,
        "artist": "Bruno Mars",
        "trimmedAvg": 254.61,
        "median": 83.2,
        "skewness": 1.95,
        "totalTracks": 109,
        "trimmedTracks": 87
    },
    {
        "rank": 6,
        "artist": "Frank Ocean",
        "trimmedAvg": 253.46,
        "median": 159.38,
        "skewness": 1.42,
        "totalTracks": 66,
        "trimmedTracks": 52
    },
    {
        "rank": 7,
        "artist": "Adele",
        "trimmedAvg": 203.66,
        "median": 102.65,
        "skewness": 2.16,
        "totalTracks": 73,
        "trimmedTracks": 57
    },
    {
        "rank": 8,
        "artist": "Drake",
        "trimmedAvg": 171.61,
        "median": 127.58,
        "skewness": 1.26,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 9,
        "artist": "Juice WRLD",
        "trimmedAvg": 168.57,
        "median": 108.7,
        "skewness": 1.11,
        "totalTracks": 178,
        "trimmedTracks": 142
    },
    {
        "rank": 10,
        "artist": "Taylor Swift",
        "trimmedAvg": 156.37,
        "median": 120.41,
        "skewness": 0.97,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 11,
        "artist": "KAROL G",
        "trimmedAvg": 142.69,
        "median": 82.46,
        "skewness": 1.37,
        "totalTracks": 152,
        "trimmedTracks": 120
    },
    {
        "rank": 12,
        "artist": "Post Malone",
        "trimmedAvg": 140.31,
        "median": 75.76,
        "skewness": 1.38,
        "totalTracks": 186,
        "trimmedTracks": 148
    },
    {
        "rank": 13,
        "artist": "SZA",
        "trimmedAvg": 128.68,
        "median": 80.24,
        "skewness": 1.5,
        "totalTracks": 146,
        "trimmedTracks": 116
    },
    {
        "rank": 14,
        "artist": "One Direction",
        "trimmedAvg": 126.2,
        "median": 99.04,
        "skewness": 1.57,
        "totalTracks": 123,
        "trimmedTracks": 97
    },
    {
        "rank": 15,
        "artist": "The Weeknd",
        "trimmedAvg": 123.86,
        "median": 68.09,
        "skewness": 1.76,
        "totalTracks": 320,
        "trimmedTracks": 256
    },
    {
        "rank": 16,
        "artist": "Travis Scott",
        "trimmedAvg": 120.79,
        "median": 77.4,
        "skewness": 1.49,
        "totalTracks": 304,
        "trimmedTracks": 242
    },
    {
        "rank": 17,
        "artist": "Morgan Wallen",
        "trimmedAvg": 116.43,
        "median": 77.67,
        "skewness": 1.5,
        "totalTracks": 159,
        "trimmedTracks": 127
    },
    {
        "rank": 18,
        "artist": "BTS",
        "trimmedAvg": 106.89,
        "median": 58.01,
        "skewness": 0.89,
        "totalTracks": 293,
        "trimmedTracks": 233
    },
    {
        "rank": 19,
        "artist": "Peso Pluma",
        "trimmedAvg": 102.64,
        "median": 43.45,
        "skewness": 1.44,
        "totalTracks": 173,
        "trimmedTracks": 137
    },
    {
        "rank": 20,
        "artist": "Kendrick Lamar",
        "trimmedAvg": 102.58,
        "median": 66.91,
        "skewness": 1.63,
        "totalTracks": 266,
        "trimmedTracks": 212
    },
    {
        "rank": 21,
        "artist": "XXXTENTACION",
        "trimmedAvg": 94.65,
        "median": 44.53,
        "skewness": 1.78,
        "totalTracks": 175,
        "trimmedTracks": 139
    },
    {
        "rank": 22,
        "artist": "Lana Del Rey",
        "trimmedAvg": 93.09,
        "median": 53.45,
        "skewness": 1.53,
        "totalTracks": 235,
        "trimmedTracks": 187
    },
    {
        "rank": 23,
        "artist": "Camila Cabello",
        "trimmedAvg": 87.65,
        "median": 46.23,
        "skewness": 2.3,
        "totalTracks": 105,
        "trimmedTracks": 83
    },
    {
        "rank": 24,
        "artist": "Junior H",
        "trimmedAvg": 82.82,
        "median": 40.99,
        "skewness": 1.52,
        "totalTracks": 189,
        "trimmedTracks": 151
    },
    {
        "rank": 25,
        "artist": "Justin Bieber",
        "trimmedAvg": 79.81,
        "median": 40.98,
        "skewness": 1.98,
        "totalTracks": 332,
        "trimmedTracks": 264
    },
    {
        "rank": 26,
        "artist": "Anuel AA",
        "trimmedAvg": 77.77,
        "median": 50.19,
        "skewness": 1.4,
        "totalTracks": 296,
        "trimmedTracks": 236
    },
    {
        "rank": 27,
        "artist": "Shawn Mendes",
        "trimmedAvg": 76.45,
        "median": 40.52,
        "skewness": 1.93,
        "totalTracks": 144,
        "trimmedTracks": 114
    },
    {
        "rank": 28,
        "artist": "Doja Cat",
        "trimmedAvg": 75.29,
        "median": 30.73,
        "skewness": 2.26,
        "totalTracks": 170,
        "trimmedTracks": 136
    },
    {
        "rank": 29,
        "artist": "Playboi Carti",
        "trimmedAvg": 74.65,
        "median": 56.7,
        "skewness": 1.2,
        "totalTracks": 178,
        "trimmedTracks": 142
    },
    {
        "rank": 30,
        "artist": "Ariana Grande",
        "trimmedAvg": 74.49,
        "median": 18.8,
        "skewness": 1.51,
        "totalTracks": 352,
        "trimmedTracks": 280
    },
    {
        "rank": 31,
        "artist": "Twenty One Pilots",
        "trimmedAvg": 67.64,
        "median": 45.62,
        "skewness": 1.15,
        "totalTracks": 155,
        "trimmedTracks": 123
    },
    {
        "rank": 32,
        "artist": "Arctic Monkeys",
        "trimmedAvg": 63.45,
        "median": 41.83,
        "skewness": 1.44,
        "totalTracks": 145,
        "trimmedTracks": 115
    },
    {
        "rank": 33,
        "artist": "Eminem",
        "trimmedAvg": 63.16,
        "median": 44.61,
        "skewness": 1.52,
        "totalTracks": 412,
        "trimmedTracks": 328
    },
    {
        "rank": 34,
        "artist": "Kanye West",
        "trimmedAvg": 62.36,
        "median": 34.41,
        "skewness": 1.7,
        "totalTracks": 464,
        "trimmedTracks": 370
    },
    {
        "rank": 35,
        "artist": "Rauw Alejandro",
        "trimmedAvg": 61.12,
        "median": 33.36,
        "skewness": 1.95,
        "totalTracks": 311,
        "trimmedTracks": 247
    },
    {
        "rank": 36,
        "artist": "Feid",
        "trimmedAvg": 61.02,
        "median": 32.76,
        "skewness": 1.62,
        "totalTracks": 275,
        "trimmedTracks": 219
    },
    {
        "rank": 37,
        "artist": "J Balvin",
        "trimmedAvg": 57.77,
        "median": 19.26,
        "skewness": 2.22,
        "totalTracks": 384,
        "trimmedTracks": 306
    },
    {
        "rank": 38,
        "artist": "Kygo",
        "trimmedAvg": 55.0,
        "median": 27.56,
        "skewness": 1.52,
        "totalTracks": 170,
        "trimmedTracks": 136
    },
    {
        "rank": 39,
        "artist": "Sabrina Carpenter",
        "trimmedAvg": 54.18,
        "median": 29.89,
        "skewness": 1.41,
        "totalTracks": 163,
        "trimmedTracks": 129
    },
    {
        "rank": 40,
        "artist": "Ozuna",
        "trimmedAvg": 52.62,
        "median": 23.32,
        "skewness": 2.26,
        "totalTracks": 385,
        "trimmedTracks": 307
    },
    {
        "rank": 41,
        "artist": "Future",
        "trimmedAvg": 52.26,
        "median": 34.81,
        "skewness": 1.57,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 42,
        "artist": "Khalid",
        "trimmedAvg": 50.74,
        "median": 21.16,
        "skewness": 1.98,
        "totalTracks": 230,
        "trimmedTracks": 184
    },
    {
        "rank": 43,
        "artist": "Tyler, The Creator",
        "trimmedAvg": 50.12,
        "median": 29.64,
        "skewness": 1.34,
        "totalTracks": 256,
        "trimmedTracks": 204
    },
    {
        "rank": 44,
        "artist": "Lil Uzi Vert",
        "trimmedAvg": 49.4,
        "median": 32.24,
        "skewness": 1.87,
        "totalTracks": 308,
        "trimmedTracks": 246
    },
    {
        "rank": 45,
        "artist": "Maluma",
        "trimmedAvg": 49.38,
        "median": 21.88,
        "skewness": 1.87,
        "totalTracks": 320,
        "trimmedTracks": 256
    },
    {
        "rank": 46,
        "artist": "Ed Sheeran",
        "trimmedAvg": 49.31,
        "median": 17.14,
        "skewness": 2.14,
        "totalTracks": 416,
        "trimmedTracks": 332
    },
    {
        "rank": 47,
        "artist": "Cardi B",
        "trimmedAvg": 48.25,
        "median": 15.64,
        "skewness": 1.89,
        "totalTracks": 165,
        "trimmedTracks": 131
    },
    {
        "rank": 48,
        "artist": "J. Cole",
        "trimmedAvg": 47.22,
        "median": 25.15,
        "skewness": 1.52,
        "totalTracks": 295,
        "trimmedTracks": 235
    },
    {
        "rank": 49,
        "artist": "A$AP Rocky",
        "trimmedAvg": 45.33,
        "median": 28.99,
        "skewness": 1.6,
        "totalTracks": 242,
        "trimmedTracks": 192
    },
    {
        "rank": 50,
        "artist": "21 Savage",
        "trimmedAvg": 45.28,
        "median": 20.51,
        "skewness": 1.63,
        "totalTracks": 355,
        "trimmedTracks": 283
    },
    {
        "rank": 51,
        "artist": "Selena Gomez",
        "trimmedAvg": 45.0,
        "median": 16.79,
        "skewness": 2.64,
        "totalTracks": 181,
        "trimmedTracks": 143
    },
    {
        "rank": 52,
        "artist": "Imagine Dragons",
        "trimmedAvg": 40.53,
        "median": 16.09,
        "skewness": 1.71,
        "totalTracks": 267,
        "trimmedTracks": 213
    },
    {
        "rank": 53,
        "artist": "Chris Brown",
        "trimmedAvg": 40.12,
        "median": 21.86,
        "skewness": 2.05,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 54,
        "artist": "Nicki Minaj",
        "trimmedAvg": 38.91,
        "median": 17.17,
        "skewness": 1.76,
        "totalTracks": 452,
        "trimmedTracks": 360
    },
    {
        "rank": 55,
        "artist": "Metro Boomin",
        "trimmedAvg": 38.16,
        "median": 15.83,
        "skewness": 1.72,
        "totalTracks": 276,
        "trimmedTracks": 220
    },
    {
        "rank": 56,
        "artist": "Arijit Singh",
        "trimmedAvg": 37.6,
        "median": 16.47,
        "skewness": 1.85,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 57,
        "artist": "Shakira",
        "trimmedAvg": 37.57,
        "median": 8.5,
        "skewness": 2.64,
        "totalTracks": 279,
        "trimmedTracks": 223
    },
    {
        "rank": 58,
        "artist": "Lil Baby",
        "trimmedAvg": 36.3,
        "median": 22.9,
        "skewness": 1.43,
        "totalTracks": 447,
        "trimmedTracks": 357
    },
    {
        "rank": 59,
        "artist": "Rihanna",
        "trimmedAvg": 35.63,
        "median": 3.64,
        "skewness": 3.07,
        "totalTracks": 385,
        "trimmedTracks": 307
    },
    {
        "rank": 60,
        "artist": "Lil Wayne",
        "trimmedAvg": 33.85,
        "median": 17.82,
        "skewness": 1.79,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 61,
        "artist": "Fuerza Regida",
        "trimmedAvg": 33.4,
        "median": 15.19,
        "skewness": 2.19,
        "totalTracks": 306,
        "trimmedTracks": 244
    },
    {
        "rank": 62,
        "artist": "Coldplay",
        "trimmedAvg": 32.91,
        "median": 18.84,
        "skewness": 1.57,
        "totalTracks": 335,
        "trimmedTracks": 267
    },
    {
        "rank": 63,
        "artist": "Halsey",
        "trimmedAvg": 32.33,
        "median": 11.53,
        "skewness": 1.97,
        "totalTracks": 224,
        "trimmedTracks": 178
    },
    {
        "rank": 64,
        "artist": "Katy Perry",
        "trimmedAvg": 32.3,
        "median": 11.17,
        "skewness": 2.94,
        "totalTracks": 204,
        "trimmedTracks": 162
    },
    {
        "rank": 65,
        "artist": "Myke Towers",
        "trimmedAvg": 31.91,
        "median": 13.69,
        "skewness": 2.06,
        "totalTracks": 440,
        "trimmedTracks": 352
    },
    {
        "rank": 66,
        "artist": "Gunna",
        "trimmedAvg": 30.58,
        "median": 21.91,
        "skewness": 1.36,
        "totalTracks": 404,
        "trimmedTracks": 322
    },
    {
        "rank": 67,
        "artist": "Beyonc\u00c3\u00a9",
        "trimmedAvg": 30.52,
        "median": 11.13,
        "skewness": 1.64,
        "totalTracks": 447,
        "trimmedTracks": 357
    },
    {
        "rank": 68,
        "artist": "$uicideboy$",
        "trimmedAvg": 29.6,
        "median": 20.4,
        "skewness": 1.62,
        "totalTracks": 399,
        "trimmedTracks": 319
    },
    {
        "rank": 69,
        "artist": "Nicky Jam",
        "trimmedAvg": 28.73,
        "median": 7.64,
        "skewness": 2.02,
        "totalTracks": 363,
        "trimmedTracks": 289
    },
    {
        "rank": 70,
        "artist": "Pritam",
        "trimmedAvg": 28.57,
        "median": 14.72,
        "skewness": 1.74,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 71,
        "artist": "Sam Smith",
        "trimmedAvg": 28.41,
        "median": 7.43,
        "skewness": 2.02,
        "totalTracks": 249,
        "trimmedTracks": 199
    },
    {
        "rank": 72,
        "artist": "Dua Lipa",
        "trimmedAvg": 26.73,
        "median": 5.46,
        "skewness": 2.48,
        "totalTracks": 281,
        "trimmedTracks": 223
    },
    {
        "rank": 73,
        "artist": "Daddy Yankee",
        "trimmedAvg": 25.47,
        "median": 5.29,
        "skewness": 2.34,
        "totalTracks": 476,
        "trimmedTracks": 380
    },
    {
        "rank": 74,
        "artist": "Miley Cyrus",
        "trimmedAvg": 24.89,
        "median": 12.09,
        "skewness": 2.07,
        "totalTracks": 248,
        "trimmedTracks": 198
    },
    {
        "rank": 75,
        "artist": "Young Thug",
        "trimmedAvg": 24.74,
        "median": 14.89,
        "skewness": 1.63,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 76,
        "artist": "David Guetta",
        "trimmedAvg": 24.59,
        "median": 10.06,
        "skewness": 2.55,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 77,
        "artist": "Maroon 5",
        "trimmedAvg": 22.01,
        "median": 7.73,
        "skewness": 2.93,
        "totalTracks": 260,
        "trimmedTracks": 208
    },
    {
        "rank": 78,
        "artist": "DaBaby",
        "trimmedAvg": 21.82,
        "median": 9.99,
        "skewness": 2.02,
        "totalTracks": 278,
        "trimmedTracks": 222
    },
    {
        "rank": 79,
        "artist": "Marshmello",
        "trimmedAvg": 21.36,
        "median": 9.68,
        "skewness": 2.03,
        "totalTracks": 257,
        "trimmedTracks": 205
    },
    {
        "rank": 80,
        "artist": "Farruko",
        "trimmedAvg": 21.21,
        "median": 8.4,
        "skewness": 2.1,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 81,
        "artist": "Quavo",
        "trimmedAvg": 20.37,
        "median": 10.53,
        "skewness": 1.83,
        "totalTracks": 317,
        "trimmedTracks": 253
    },
    {
        "rank": 82,
        "artist": "OneRepublic",
        "trimmedAvg": 20.29,
        "median": 6.12,
        "skewness": 2.92,
        "totalTracks": 238,
        "trimmedTracks": 190
    },
    {
        "rank": 83,
        "artist": "Lady Gaga",
        "trimmedAvg": 19.96,
        "median": 4.94,
        "skewness": 1.76,
        "totalTracks": 374,
        "trimmedTracks": 298
    },
    {
        "rank": 84,
        "artist": "Disney",
        "trimmedAvg": 19.77,
        "median": 10.88,
        "skewness": 2.05,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 85,
        "artist": "Red Hot Chili Peppers",
        "trimmedAvg": 19.72,
        "median": 12.36,
        "skewness": 1.9,
        "totalTracks": 272,
        "trimmedTracks": 216
    },
    {
        "rank": 86,
        "artist": "The Beatles",
        "trimmedAvg": 19.17,
        "median": 6.9,
        "skewness": 2.1,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 87,
        "artist": "Ty Dolla $ign",
        "trimmedAvg": 18.02,
        "median": 10.29,
        "skewness": 1.82,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 88,
        "artist": "The Chainsmokers",
        "trimmedAvg": 16.45,
        "median": 6.55,
        "skewness": 2.27,
        "totalTracks": 277,
        "trimmedTracks": 221
    },
    {
        "rank": 89,
        "artist": "Avicii",
        "trimmedAvg": 15.63,
        "median": 5.74,
        "skewness": 1.89,
        "totalTracks": 260,
        "trimmedTracks": 208
    },
    {
        "rank": 90,
        "artist": "Michael Jackson",
        "trimmedAvg": 14.18,
        "median": 5.01,
        "skewness": 2.37,
        "totalTracks": 336,
        "trimmedTracks": 268
    },
    {
        "rank": 91,
        "artist": "Arc\u00c3\u00a1ngel",
        "trimmedAvg": 14.14,
        "median": 6.63,
        "skewness": 1.81,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 92,
        "artist": "JAY-Z",
        "trimmedAvg": 13.93,
        "median": 5.02,
        "skewness": 2.24,
        "totalTracks": 447,
        "trimmedTracks": 357
    },
    {
        "rank": 93,
        "artist": "Calvin Harris",
        "trimmedAvg": 12.84,
        "median": 3.92,
        "skewness": 2.97,
        "totalTracks": 349,
        "trimmedTracks": 279
    },
    {
        "rank": 94,
        "artist": "Linkin Park",
        "trimmedAvg": 12.69,
        "median": 3.13,
        "skewness": 2.71,
        "totalTracks": 477,
        "trimmedTracks": 381
    },
    {
        "rank": 95,
        "artist": "Wiz Khalifa",
        "trimmedAvg": 12.51,
        "median": 7.19,
        "skewness": 1.89,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 96,
        "artist": "Sia",
        "trimmedAvg": 10.58,
        "median": 2.71,
        "skewness": 2.4,
        "totalTracks": 497,
        "trimmedTracks": 397
    },
    {
        "rank": 97,
        "artist": "Snoop Dogg",
        "trimmedAvg": 9.36,
        "median": 4.44,
        "skewness": 1.99,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 98,
        "artist": "Pitbull",
        "trimmedAvg": 8.78,
        "median": 3.33,
        "skewness": 2.42,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 99,
        "artist": "Queen",
        "trimmedAvg": 8.04,
        "median": 3.93,
        "skewness": 3.19,
        "totalTracks": 500,
        "trimmedTracks": 400
    },
    {
        "rank": 100,
        "artist": "Die drei ???",
        "trimmedAvg": 3.82,
        "median": 3.68,
        "skewness": 1.03,
        "totalTracks": 500,
        "trimmedTracks": 400
    }
];

// Trajectory prediction logic
function predictTrajectory(trimmedAvg, median, skewness, totalTracks) {
    const avgMedianRatio = trimmedAvg / median;
    const consistency = 1 / (1 + skewness); // Lower skew = higher consistency

    let trajectory = {
        type: '',
        icon: '',
        description: ''
    };

    // Rising Star: High avg, low skew, relatively new (fewer tracks)
    if (trimmedAvg > 250 && skewness < 1.2 && totalTracks < 150) {
        trajectory.type = 'rising-star';
        trajectory.icon = '';
        trajectory.description = `Strong upward trajectory. With ${totalTracks} tracks averaging ${trimmedAvg.toFixed(0)}M streams and low skewness (${skewness.toFixed(2)}), this artist shows consistent hit-making ability. Expect continued growth.`;
    }
    // Consistent Performer: Moderate-high avg, low-moderate skew, many tracks
    else if (trimmedAvg > 100 && skewness < 1.5 && totalTracks > 150) {
        trajectory.type = 'consistent-performer';
        trajectory.icon = '';
        trajectory.description = `Stable and reliable. With ${totalTracks} tracks and skewness of ${skewness.toFixed(2)}, this artist consistently delivers. The ${trimmedAvg.toFixed(0)}M average suggests sustained success.`;
    }
    // Hit Dependent: High skew, big gap between avg and median
    else if (skewness > 1.8 || avgMedianRatio > 2.5) {
        trajectory.type = 'hit-dependent';
        trajectory.icon = '';
        trajectory.description = `Reliant on mega-hits. High skewness (${skewness.toFixed(2)}) indicates success depends on a few viral songs. Median (${median.toFixed(0)}M) much lower than average (${trimmedAvg.toFixed(0)}M). Future uncertain.`;
    }
    // Declining: Lower avg despite many tracks
    else if (trimmedAvg < 50 && totalTracks > 300) {
        trajectory.type = 'declining';
        trajectory.icon = '';
        trajectory.description = `Potential decline. Despite ${totalTracks} tracks, average streams (${trimmedAvg.toFixed(0)}M) suggest diminishing returns. May need reinvention to maintain relevance.`;
    }
    // Default: Moderate performer
    else {
        trajectory.type = 'consistent-performer';
        trajectory.icon = '';
        trajectory.description = `Moderate trajectory. With ${totalTracks} tracks averaging ${trimmedAvg.toFixed(0)}M streams, this artist maintains steady performance. Skewness of ${skewness.toFixed(2)} suggests room for optimization.`;
    }

    return trajectory;
}

// Render table
function renderTable(data) {
    const tbody = document.getElementById('artistsBody');
    tbody.innerHTML = '';

    data.forEach((artist, index) => {
        const trajectory = predictTrajectory(
            artist.trimmedAvg,
            artist.median,
            artist.skewness,
            artist.totalTracks
        );

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${artist.rank}</strong></td>
            <td class="artist-name">${artist.artist}</td>
            <td class="metric-value">${artist.trimmedAvg.toFixed(2)}</td>
            <td class="metric-value">${artist.median.toFixed(2)}</td>
            <td class="metric-value">${artist.skewness.toFixed(2)}</td>
            <td class="metric-value">${artist.trimmedTracks}/${artist.totalTracks}</td>
            <td>
                <div class="trajectory-badge ${trajectory.type}">
                    <span>${trajectory.icon}</span>
                    <span>${trajectory.type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>
                </div>
                <div class="trajectory-description">${trajectory.description}</div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Search functionality
document.getElementById('search').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const trajectoryFilter = document.getElementById('trajectory-filter').value;

    const filtered = artistsData.filter(artist => {
        const matchesSearch = artist.artist.toLowerCase().includes(searchTerm);
        const trajectory = predictTrajectory(artist.trimmedAvg, artist.median, artist.skewness, artist.totalTracks);
        const matchesTrajectory = trajectoryFilter === 'all' || trajectory.type === trajectoryFilter;

        return matchesSearch && matchesTrajectory;
    });

    renderTable(filtered);
});

// Trajectory filter
document.getElementById('trajectory-filter').addEventListener('change', (e) => {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const trajectoryFilter = e.target.value;

    const filtered = artistsData.filter(artist => {
        const matchesSearch = artist.artist.toLowerCase().includes(searchTerm);
        const trajectory = predictTrajectory(artist.trimmedAvg, artist.median, artist.skewness, artist.totalTracks);
        const matchesTrajectory = trajectoryFilter === 'all' || trajectory.type === trajectoryFilter;

        return matchesSearch && matchesTrajectory;
    });

    renderTable(filtered);
});

// Sorting functionality
let sortDirection = {};
document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
        const sortKey = th.dataset.sort;
        sortDirection[sortKey] = !sortDirection[sortKey];

        const sorted = [...artistsData].sort((a, b) => {
            let aVal, bVal;

            switch (sortKey) {
                case 'rank':
                    aVal = a.rank;
                    bVal = b.rank;
                    break;
                case 'artist':
                    aVal = a.artist;
                    bVal = b.artist;
                    break;
                case 'trimmed-avg':
                    aVal = a.trimmedAvg;
                    bVal = b.trimmedAvg;
                    break;
                case 'median':
                    aVal = a.median;
                    bVal = b.median;
                    break;
                case 'skewness':
                    aVal = a.skewness;
                    bVal = b.skewness;
                    break;
                case 'tracks':
                    aVal = a.totalTracks;
                    bVal = b.totalTracks;
                    break;
            }

            if (typeof aVal === 'string') {
                return sortDirection[sortKey] ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            }
            return sortDirection[sortKey] ? aVal - bVal : bVal - aVal;
        });

        renderTable(sorted);
    });
});

// Initial render
renderTable(artistsData);