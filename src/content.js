// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  memories: {
    title: 'our memories',
    nextButton: 'SEE A LETTER',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
    ],
  },



  flowers: {
    title: 'for you',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"بحبك وبحب كل حاجه فيك وحبك ليا "`,
      `"الانسان الوحيد اللى مقدرش استغنى عنو والله  "`,
      `"بحب انك بتميزنى ف كل حاجه "`,
      `"حبيب قلبى وكل حياتى عمر"`,
      `"سنه قضيناها سوا وعقبال باقى العمر واحنا سوا يعمرى"`,
      `"بحبك وهفضل متمسكه بيك علشان مش هعرف اكون انا غير معاك"`,
      `"مكنتش اعرف انى هحبك الحب دا كلو وبالشكل دا"`,
      `"احلى صدفه حصلتلى ف حياتى يعمر"`,
    ],
  },

  song: {
    title: 'our song',
    nextButton: 'A VIRTUAL FLOWERS FOR YOU',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    nextButton: 'A SONG FOR YOU',
    message: ` 
   عمر حبيبى والوحيد القريب لقلبى كل سنه واحنا سوا مفيش حاجه مفرقانا وكل سنه نحتفل بيه سوا يعمرى والسنه الجايه نحتفل بيه واحنا مخطوبين ان شاء الله السنه اللى فاتت قولتلى ان كان نفسك تقضى عيد ميلادك معايا وقولتلى انها متعوضه وانا عوضتهالك اهو يعمرى وبنحتفل بيه سوا وانت بتقرأ الماسدج دى جمبى ومبتسم وهتبصلى دلوقتى وتضحك 😂♥️ سلومتك بتحبك اوى عدينا ب ايام كتير اوى كلها مشاكل ومش فاهمين فيها بعض بس برغم المشاكل دا احنا حبنا لبعض بيزيد وربنا يديم حبنا لبعض وتفضل جمبى ومعايا وكل سنه نكبر سوا واشوفك انجح واحد وانا ف ضهرك وسنداك زى مانت ساندنى وواقف جمبى ف كل اوقاتى بحبك اوى ينورعينى 🥹🫂🫂🫂🫂
`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
