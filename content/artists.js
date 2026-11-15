/* the artists, in the order they show on the front page: shortest name to
   longest as set in the list (Gregor, 2026-11-08). a new artist goes where
   their name's width fits.

   change or add one here and the build redoes their page, the artists grid,
   the sitemap and llms.txt. locally run node tools/build.mjs, on github it
   just happens when you push.

   slug        the url: 'john-bear' is audiospatials.com/john-bear
   name        how they write it
   description a sentence or two for google and link previews
   photo       the artist's photo, in img/artists/. fills their name on the artists list
               (from its 1200px copy in img/artists/sm/, make one when adding an artist)
               and opens their page unless `hero` says otherwise (photo or video like
               'video/luci-red.mp4')
   focus       optional, where to aim when the photo is cropped on the front page's
               photo reel, as css object-position: '10% 50%' is near the left edge,
               halfway down. without it the reel aims at 'center 30%'
   tagline     optional, short line under the name
   bio         paragraphs, one string each
   photos      optional, more photos further down. anything with a slash is a
               path under img/, so 'video/luci-red.mp4' is a silent loop with
               img/video/luci-red.webp as the still
   flip        optional, true mirrors the top of the page: photo on the right
   captions    optional, { 'photo-file.webp': 'text' }, small line under that
               photo, left exactly as typed
   credit      optional, line under the photos (photographer, poster artist)
   listen      optional, players. kind is 'spotify', 'soundcloud' or 'youtube',
               url is the normal share link, title how it should read, sub is an
               optional small line under it. nothing loads till someone clicks
   note        optional, small line under the players (credits etc)
   links       optional, where else to find them: { title: 'Instagram',
               handle: '@name', url }. shows as rows under the bio, also goes
               in the search engine data
   releases    optional, shows their records from content/music.js, matched by
               the artist name as written there ('CANARY')
   listenLast  optional, true moves spotify/youtube players below the photos.
               soundcloud always stays under the bio
*/

const ARTISTS = [
    {
        slug: 'luci',
        description: 'Berlin DJ, originally from California and formed in the Lyon underground. Dark, hypnotic sets drawn from post-rock and goth.',
        name: 'LUCI',
        photo: 'luci.webp',
        hero: 'video/luci-red.mp4',
        bio: [
            'LUCI is a Berlin-based DJ, first emerging from the underground Lyon scene and originally from California. She draws inspiration from post-rock and gothic rock. Her captivating, dark, and hypnotic sets have taken her across France, with performances in cities like Paris, Lyon, and Montpellier and in 2026, Berlin.',
            'Her successful shows have led her to share the stage with renowned artists such as David Löhlein, Cassie Raptor, Nikolina, LOLALITA, FUTUR IS OFFLINE, and MA ČKA.',
        ],
        listen: [
            { kind: 'soundcloud', url: 'https://soundcloud.com/luci-picarelli/input-device-recording-1', title: 'luci @ ÆDEN (21.03.26)' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/luci-picarelli/luci-sucre-lyon-06-10-25', title: 'luci @ Le Sucre (Lyon, 10-06-25)' },
        ],
        photos: ['luci-stage.webp', 'video/luci-crowd.mp4', 'luci.webp'],
        links: [
            { title: 'Instagram', handle: '@luci._luci._', url: 'https://www.instagram.com/luci._luci._/' },
        ],
    },
    {
        slug: 'krow',
        description: 'Minimal house and deep tech DJ with Chicago and San Francisco roots. Played Lollapalooza 2023.',
        name: 'kröw',
        photo: 'krow.webp',
        bio: [
            'kröw intricately weaves her Chicago roots and San Francisco upbringing into her music. She has curated a unique blend of Minimal House/Deep Tech with her distinctive touch you can only ever understand live.',
            'A true milestone in her career was her music festival debut at Lollapalooza 2023. Her emphasis on delivering hypnotic beats, along with a fifth sense for what the crowd desires, keeps the dance floor packed all night long. Her dedication to pushing the boundaries of music makes her an unmissable talent.',
        ],
        listen: [
            { kind: 'youtube', url: 'https://www.youtube.com/watch?v=qLlb-5TRAX8', title: 'kröw, live' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/stephkrow/for-my-angels', title: 'for my angels <3' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/stephkrow/steph-lolla-2023', title: 'LIVE @ Lollapalooza 2023 Budlight Backyard Stage' },
        ],
        photos: ['krow-live-6.webp', 'krow-live-5.webp', 'krow-press-4.webp', 'krow-show-9.webp'],
        links: [
            { title: 'Instagram', handle: '@stephkrow', url: 'https://www.instagram.com/stephkrow/' },
        ],
    },
    {
        slug: 'wibes',
        description: 'Wibes is an Oslo-based Norwegian-American duo, Hansine and Avery, making indie, dream pop and IDM.',
        name: 'Wibes',
        photo: 'wibes.webp',
        focus: '55% 40%',
        bio: [
            'Wibes is an Oslo-based Norwegian-American duo made up of Hansine and Avery. They met by chance on a bus heading to a rave in Oslo in 2022. They clicked instantly and started sending each other demos.',
            'Wibes doesn’t seek to make any particular type of music. Each song springs from the ether. Outputs span indie, dream pop, and IDM. It is dreamy without being sleepy and playful without being shallow.',
            'Avery’s background doing his PhD on bioacoustics supports unexpected sonic combinations, while Hansine’s filmmaking background underlies their storytelling and aesthetics.',
            'Their self-titled EP was recorded in the Santa Cruz Mountains and released in September 2026, mastered by Josh Jacobs at Sonic Zen Studios in Oakland, CA.',
        ],
        listen: [
            { kind: 'spotify', url: 'https://open.spotify.com/artist/4KoCahKQz3CB1c7d5FaW1l', title: 'Wibes', sub: 'Top tracks' },
        ],
        links: [
            { title: 'Instagram', handle: '@wibes_musics', url: 'https://www.instagram.com/wibes_musics/' },
        ],
        photos: ['wibes-2.webp', 'wibes-3.webp'],
    },
    {
        slug: 'fennec',
        description: 'A Santa Cruz band blending rock, folk and electronic sound, led by Hunter Bowersmith.',
        name: 'FENNEC',
        photo: 'fennec.webp',
        tagline: 'A Santa Cruz-based band.',
        bio: [],
        photos: ['fennec-poster-1.webp', 'fennec-poster-2.webp', 'fennec-poster-3.webp'],
        credit: 'Poster art by Ross Mantell',
        links: [
            { title: 'Instagram', handle: '@heyitsfennec', url: 'https://www.instagram.com/heyitsfennec/' },
        ],
    },
    {
        slug: 'canary',
        description: 'Canary (Marie Smith) is a singer and songwriter based in Santa Cruz.',
        name: 'Canary',
        photo: 'canary-5.webp',
        bio: [
            'Canary (Marie Smith) is a singer and songwriter based in Santa Cruz.',
        ],
        listen: [
            { kind: 'spotify', url: 'https://open.spotify.com/track/6TScGgwFhYTpp1AD2iz7QQ', title: 'Dragonfly', sub: 'New single' },
            { kind: 'spotify', url: 'https://open.spotify.com/track/3sCwz65jI7B7WFCzaVsoIw', title: 'gentle', sub: 'Single' },
            { kind: 'youtube', url: 'https://www.youtube.com/watch?v=5LAzm3qv7Lk', title: 'Dragonfly' },
        ],
        links: [
            { title: 'Instagram', handle: '@canary.the.marie', url: 'https://www.instagram.com/canary.the.marie/' },
            { title: 'YouTube', handle: '@mariesmith-e3z', url: 'https://www.youtube.com/@mariesmith-e3z' },
            { title: 'Spotify', handle: 'CANARY', url: 'https://open.spotify.com/artist/24kq3vkcI4KzzE3W2d2FUA' },
        ],
        releases: 'CANARY',
        photos: ['canary-2.webp', 'canary-3.webp', 'canary-4.webp', 'video/canary-room.mp4'],
    },
    {
        slug: 'tadevsz',
        description: 'TADEVSZ (Tadeusz Valadrian-Smith) is a producer and performer who has worked with Portland artists since 2015. Rap, reggaeton and DnB.',
        name: 'TADEVSZ',
        photo: 'tadeusz.webp',
        hero: 'tadeusz-2.webp',
        bio: [
            'Based in Portland, OR, TADEVSZ (Tadeusz Valadrian-Smith) is the name he uses when producing, performing, and portraying the person he wants to be. He has been producing since 2015, collaborating with other Portland artists and working toward a sound unique to his values, lived experience, and culture.',
            'He grew up with an American mom who listened to Morrissey and the Beastie Boys and a Colombian dad who listened to Willie Colón and Manu Chao, and he has always struggled to find a balance between all the sounds and rhythms that make him move. That balance is the goal. He wants to make people bounce, to set aside his inner dialogue and transmit himself faithfully through sound.',
            'His debut album ranges across genres, all aimed at making his own head nod: rap, reggaeton, DnB. He makes the types of music that inspire him, and he hopes others enjoy it as much as he enjoys making it.',
        ],
        listen: [
            { kind: 'spotify', url: 'https://open.spotify.com/artist/3ktJvEuNd4W6KV16KfbYci', title: 'TADEVSZ', sub: 'Top tracks' },
        ],
        links: [
            { title: 'SoundCloud', handle: 'TADEVSZ', url: 'https://soundcloud.com/user-976868861-143056506' },
            { title: 'Apple Music', handle: 'TADEVSZ', url: 'https://music.apple.com/us/artist/tadevsz/1795599218' },
        ],
        photos: ['tadeusz-4.webp', 'tadeusz-3.webp'],
        captions: { 'tadeusz-3.webp': 'day by day 2025' },
    },
    {
        slug: 'stazrad',
        description: 'A folk song that turns hardcore. Emo, prog and finger-picked acoustic songs from a Bay Area artist born in St. Louis.',
        name: 'Stäzrad',
        photo: 'stazrad.webp',
        flip: true,
        bio: [
            'If Stäzrad’s style could be distilled to a single word it would be: authentic, raw, and emo (a single word wouldn’t suffice). Emo as in emotionally vulnerable lyrical content conveyed through gut-wrenching vocal releases over musical climaxes that are sure to transport you into an existential catharsis…but of course, the tendrils of midwest emo (in the traditional sense) and hardcore have slithered their way all throughout the folk-acoustic and poly-rhythmic musings of this unique artist.',
            'Drawing inspiration from the psychedelic 60s from the likes of Pink Floyd and The Beatles (after they discovered acid ofc) all the way to modern prog-rock stylings from the iconic Radiohead soundscape and post-hardcore breakdowns of Circa Survive, we find ourselves with a one: Stäzrad. Have you ever heard a folk song turn hardcore? As if Fleetwood Mac were cowriting a tune with Bob Dylan when suddenly the whole squad was transported to the middle of an Underoath mosh pit? If that’s hard to fathom give Stäzrad’s finger-pickin’, heart-rippin’ original “Autumn-Like Changes” a listen :)',
            'An inter-dimensional pontificator adventuring through time and space, manifested into a physical form in our shared dimension and instilled with the conviction to share perspective through audio artform is where we find our artist. Born and raised in St. Louis, Stäzrad busted out of the midwest and hit the road full time to pursue a life of nomadic adventure chasing rock climbs and rock shows across the North American West. The siren song of the West Coast has finally lured Stäz into a California dreamin’ era that now establishes East Bay as home-base.',
        ],
        listen: [
            { kind: 'soundcloud', url: 'https://soundcloud.com/stazrad/gist-ode-to-mac-miller', title: 'gist (ode to mac miller)' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/stazrad/they-themestry', title: 'they/themestry' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/stazrad/salad-for-life-tk0-mp3', title: 'salad for life tk0.mp3' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/stazrad/sets/originals', title: 'Originals', sub: 'Playlist' },
        ],
        links: [
            { title: 'Instagram', handle: '@stazrad', url: 'https://www.instagram.com/stazrad/' },
        ],
    },
    {
        slug: 'john-bear',
        description: 'Santa Cruz folk songwriter, originally from Birmingham, Alabama. Blueberry Pie EP out on Audiospatials.',
        name: 'John Bear',
        photo: 'john-bear.webp',
        tagline: 'John Bear is a folk artist in Santa Cruz.',
        bio: [
            "You know that feeling when you find a new song you love? The song that understands you and speaks to you like a good listener? The music that feels like it's keeping you alive and afloat in a life who's waters are far deeper than your toes can reach? I desire with the wildest reaches of my heart that my songs can be that for people.",
            "Writing songs is something I can't help but do. Like trees can't help but grow out of our soil. Sharing the songs is my effort to make the world a kinder place than I found it.",
            "John Denver and the Nitty Gritty Dirt Band helped me find my love for music at a young age. I am from Birmingham Alabama but never found home until I found California. And from here I want to be the songs that people can lean on.",
            "— John Bear",
        ],
        listen: [
            { kind: 'spotify', url: 'https://open.spotify.com/album/1BOYiMGrk8CGzkVfN4N7aj', title: 'Blueberry Pie EP', sub: 'EP' },
            { kind: 'spotify', url: 'https://open.spotify.com/artist/1AdQ7OOSbL8yQlqB9KkNVS', title: 'John Bear', sub: 'Top tracks' },
            { kind: 'youtube', url: 'https://youtu.be/W0M-0-JVSZM', title: 'Short Song For a Long Love', sub: 'Official music video' },
        ],
        note: 'Blueberry Pie + Rachel Made Coffee produced and mixed by Hunter Bowersmith. Mastered by Gregor Egan on Blueberry Pie EP by John Bear.',
        photos: ['john-bear-3.webp', 'john-bear-4.webp'],
        links: [
            { title: 'Instagram', handle: '@johnbearradio', url: 'https://www.instagram.com/johnbearradio/' },
        ],
    },
    {
        slug: 'ses-eye-ohm',
        description: 'Live looping artist from Los Angeles, now in Santa Cruz. Hip hop, reggae, bossa nova and R&B, built from the ground up in real time.',
        name: 'Ses Eye Ohm',
        photo: 'ses-eye-ohm.webp',
        bio: [
            'Ses Eye Ohm is a live looping artist who builds each song from the ground up in front of you, layering vocals, rhythms, and melodies into a groove that feels both spontaneous and deeply intentional. His sound lives where hip hop, reggae, bossa nova, and R&B meet, pairing laid-back warmth with lyrical depth.',
            'Born and raised in Los Angeles and now based in Santa Cruz, California, Ses Eye Ohm carries the creative pulse of the city he grew up in along with the easygoing spirit of the coast he now calls home. That mix shows in the music, which is rooted in rhythm, open-hearted, and always moving.',
            'Every performance is a one-person-band experience, unfolding in real time. Whether on an intimate session stage like The Recordium or at a festival, Ses Eye Ohm invites audiences to listen closely, move freely, and find their own place in the space in between.',
        ],
        listen: [
            { kind: 'youtube', url: 'https://youtu.be/q0nHvDBi7Dk', title: 'The Space In Between', sub: 'Live at The Recordium' },
        ],
    },
    {
        slug: 'margo-flow',
        description: 'New York City singer-songwriter. Folk and pop about the inner world and the natural one.',
        name: 'Margo Flow',
        photo: 'margo-flow.webp',
        bio: [
            'Margo Flow is a singer-songwriter based in New York City. Her songs are a patchwork expression of the emotional ebb and flow of her internal landscape along with a calling for hope and appreciation of the natural world and sustainability. Her sound is inspired by 60s folk artists, like Bob Dylan and Joni Mitchell, and modern confessional artists, like Taylor Swift and Lizzy McAlpine. She tries to emulate the song of the natural world in her music through her lyrics and sonic world. Pop, folk, and acoustic genres inspire her sound. She hopes that her songs can serve as a gateway for inspiring others to take steps towards enlivening their own personal dreams and their dreams for the world at large.',
        ],
        listen: [
            { kind: 'soundcloud', url: 'https://soundcloud.com/margo-anna/children', title: 'children' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/margo-anna/nyc', title: 'nyc' },
        ],
        links: [
            { title: 'Instagram', handle: '@margoflow', url: 'https://www.instagram.com/margoflow/' },
        ],
    },
    {
        slug: 'gregor-egan',
        description: 'LA producer and DJ. Hypnotic, textural techno shaped by jazz training and Chicago house.',
        name: 'Gregor Egan',
        photo: 'gregor-egan.webp',
        hero: 'gregor-egan-grain.webp',
        links: [
            { title: 'Instagram', handle: '@gregor.egan', url: 'https://www.instagram.com/gregor.egan/' },
            { title: 'Website', handle: 'gregoregan.com', url: 'https://gregoregan.com/' },
        ],
        bio: [
            'Gregor Egan is a Los Angeles-based techno producer and DJ.',
            'He began producing in 2020, drawing from trip-hop, electronica, and IDM before narrowing his focus. Textural and dark sound design, built now around Elektron hardware and a Moog Grandmother.',
        ],
        listen: [
            { kind: 'soundcloud', url: 'https://soundcloud.com/gregoregan/spontaneous-friday-mix', title: 'Spontaneous Friday Mix' },
            { kind: 'soundcloud', url: 'https://soundcloud.com/gregoregan/for-hor', title: 'floater' },
        ],
        photos: ['gregor-egan-stage.webp', 'gregor-egan.webp'],
    },
    {
        slug: 'wolfmanwoof',
        description: 'Two producers, one from techno and one from experimental synth-rock, meeting in between. Moonrise EP out now.',
        name: 'WOLFMANWOOF',
        photo: 'wolfmanwoof.webp',
        focus: '10% 50%',
        bio: [
            'WOLFMANWOOF is a collaborative project between two producers working in opposite corners of music. Techno and experimental synth-rock. The music lives somewhere in between.',
        ],
        releases: 'WOLFMANWOOF',
        // used to be the front page photo
        photos: ['wolfmanwoof-blur.webp'],
    },
    /* on the old squarespace grid, no pages yet. uncomment once they have a
       photo, description and bio
    { slug: 'the-silver-spurs', name: 'The Silver Spurs', photo: '' },
    { slug: 'hunter-ray', name: 'Hunter Ray', photo: '' },
    { slug: 'pablo-cervantes', name: 'Pablo Cervantes', photo: '' },
    */
];
