// Music for each name: a hymn or song to sing, a recording to listen to, or both.
// Seven names have none on purpose, because nothing fit them well.
//
// Each item:
//   t   title
//   b   book: "H" Hymns (1985), "N" Hymns for Home and Church, "CS" Children's Songbook
//   n   number in that book (a page number for the Children's Songbook)
//   u   the song's page on ChurchofJesusChrist.org, which opens in the Gospel Library app
//   by  for a recording with no page to sing from: where the piece comes from
//   y   YouTube video id of a recording on The Tabernacle Choir at Temple Square's own channel
//   w   one line on why it goes with this name
const MUSIC = {
"Savior": [
  {t:"Silent Night", b:"H", n:204, u:"study/manual/hymns/silent-night", y:"gNep23JerIk", w:"The carol tells of the night He was born and greets the child by this name."}
],
"Redeemer": [
  {t:"I Know That My Redeemer Lives", b:"H", n:136, u:"study/manual/hymns/i-know-that-my-redeemer-lives", y:"_1Uw-4Q4UfI", w:"Job’s words from tonight’s verse, turned into a testimony of everything the living Christ does for us."}
],
"Bread of Life": [
  {t:"Bread of Life, Living Water", b:"N", n:1008, u:"study/music/hymns-for-home-and-church/bread-of-life-living-water", w:"A newer hymn that remembers what Jesus gave for us and asks Him, by this very name, to feed our souls."}
],
"Lord": [
  {t:"Joy to the World", b:"H", n:201, u:"study/manual/hymns/joy-to-the-world", y:"7r3VVMUhAxU", w:"The carol opens by announcing that the Lord has come and asks all the earth to receive her King."}
],
"Creator": [
  {t:"How Great Thou Art", b:"H", n:86, u:"study/manual/hymns/how-great-thou-art", y:"e4BthL6pcLM", w:"A hymn of awe at what the Creator made, and at His coming to save us."}
],
"Son of the Living God": [
  {t:"This Is the Christ", b:"N", n:1017, u:"study/music/hymns-for-home-and-church/this-is-the-christ", y:"bVWPSjlwhZg", w:"The witness of those who saw the risen Savior, and ours with them: this is the Christ, the Son of God."}
],
"Only Begotten Son": [
  {t:"He Sent His Son", b:"CS", n:34, u:"study/manual/childrens-songbook/he-sent-his-son", w:"A children’s song that asks how the Father could show His love, and answers with the gift of His Son."}
],
"Beloved Son": [
  {t:"This Is My Beloved Son", b:"CS", n:76, u:"study/manual/childrens-songbook/this-is-my-beloved-son", w:"A children’s song about the times the Father introduced His Son with these words."}
],
"Holy One of Israel": [
  {t:"Redeemer of Israel", b:"H", n:6, u:"study/manual/hymns/redeemer-of-israel", w:"A covenant people rejoicing in the Holy One who leads and delivers them."}
],
"Wonderful": [
  {t:"For unto Us a Child Is Born", by:"From Handel’s Messiah", y:"eQN9oCTHtSc", w:"Handel set Isaiah 9:6 to music. Listen for each of the five names as the choir declares it."}
],
"Counsellor": [
  {t:"Be Thou My Vision", b:"N", n:1073, u:"study/music/hymns-for-home-and-church/be-thou-my-vision", y:"6q7kNr1XCIs", w:"An old Irish prayer asking the Lord to be our wisdom and our guide."}
],
"The Mighty God": [
  {t:"A Mighty Fortress Is Our God", b:"H", n:68, u:"study/manual/hymns/a-mighty-fortress-is-our-god", w:"Martin Luther’s hymn of trust in the strength of God."}
],
"The Everlasting Father": [
  {t:"O God, Our Help in Ages Past", b:"H", n:31, u:"study/manual/hymns/o-god-our-help-in-ages-past", y:"jRbk16T_PT4", w:"A hymn about the God who was before the hills and will be our home forever."}
],
"The Prince of Peace": [
  {t:"Hark! The Herald Angels Sing", b:"H", n:209, u:"study/manual/hymns/hark-the-herald-angels-sing", y:"SFjMPaOBzXc", w:"The carol hails the newborn King by this very title."}
],
"King of Kings": [
  {t:"What Child Is This?", b:"N", n:1203, u:"study/music/hymns-for-home-and-church/what-child-is-this", y:"OdbKpxwKqco", w:"The carol answers its own question: the baby in Mary’s arms is the King of kings."},
  {t:"Hallelujah", by:"From Handel’s Messiah", y:"BBZ7AfZR9xs", w:"Handel set this very title to music. Listen for “King of Kings, and Lord of Lords.”"}
],
"The Almighty": [
  {t:"Praise to the Lord, the Almighty", b:"H", n:72, u:"study/manual/hymns/praise-to-the-lord-the-almighty", y:"3NNatbKemz0", w:"A hymn of praise to the Almighty, who made us and sustains us."}
],
"Master": [
  {t:"Master, the Tempest Is Raging", b:"H", n:105, u:"study/manual/hymns/master-the-tempest-is-raging", w:"The disciples cry out to their Master in the storm, and He answers with peace."}
],
"King of the Jews": [
  {t:"With Wondering Awe", b:"H", n:210, u:"study/manual/hymns/with-wondering-awe", w:"Wise men came looking for the one born King of the Jews. This carol tells of their journey."}
],
"Prophet": [
  {t:"Jesus of Nazareth, Savior and King", b:"H", n:181, u:"study/manual/hymns/jesus-of-nazareth-savior-and-king", w:"The crowd in tonight’s verse called Him Jesus of Nazareth. This sacrament hymn begins with the same name and adds what else He is."}
],
"Teacher": [
  {t:"Lord, I Would Follow Thee", b:"H", n:220, u:"study/manual/hymns/lord-i-would-follow-thee", y:"TE1vWJFX-jo", w:"A prayer to learn from the Savior and to treat others the way He taught."}
],
"Immanuel": [
  {t:"O Come, O Come, Emmanuel", b:"N", n:1211, u:"study/music/hymns-for-home-and-church/o-come-o-come-emmanuel", y:"FqkUPUSY8ds", w:"An ancient Advent hymn that pleads for God to come and be with His people."}
],
"Advocate": [
  {t:"I Stand All Amazed", b:"H", n:193, u:"study/manual/hymns/i-stand-all-amazed", w:"A hymn of wonder at the love that moved Jesus to suffer for us."}
],
"Mediator": [
  {t:"Amazing Grace", b:"N", n:1010, u:"study/music/hymns-for-home-and-church/amazing-grace", y:"C2arm5ydeJc", w:"A hymn about the grace that reaches us through Christ and brings us home."}
],
"Judge": [
  {t:"Jesus, Once of Humble Birth", b:"H", n:196, u:"study/manual/hymns/jesus-once-of-humble-birth", w:"The hymn sets His first coming in humility beside His return in glory."}
],
"Chief Cornerstone": [
  {t:"How Firm a Foundation", b:"H", n:85, u:"study/manual/hymns/how-firm-a-foundation", y:"r0Xvr8maR34", w:"A hymn about building on the Lord’s word, a foundation that holds."}
],
"Author and Finisher of Our Faith": [
  {t:"Look unto Christ", b:"N", n:1032, u:"study/music/hymns-for-home-and-church/look-unto-christ", w:"Hebrews 12 asks us to run with patience, looking to Jesus. This newer hymn says the same: keep looking to Christ, and press on."}
],
"Lamb of God": [
  {t:"Glory to God on High", b:"H", n:67, u:"study/manual/hymns/glory-to-god-on-high", y:"D3cCV0CLLGY", w:"A hymn of praise that joins heaven in declaring the Lamb worthy."}
],
"Good Shepherd": [
  {t:"The Lord Is My Shepherd", b:"H", n:108, u:"study/manual/hymns/the-lord-is-my-shepherd", y:"dcOS5JWUD0o", w:"Psalm 23 as a hymn: the Shepherd who leads us, feeds us, and stays beside us."}
],
"The Shepherd and Bishop of Souls": [
  {t:"Dear to the Heart of the Shepherd", b:"H", n:221, u:"study/manual/hymns/dear-to-the-heart-of-the-shepherd", w:"The Shepherd goes after the sheep that have wandered, and asks us to help."}
],
"Fountain of Living Waters": [
  {t:"Come, Thou Fount of Every Blessing", b:"N", n:1001, u:"study/music/hymns-for-home-and-church/come-thou-fount-of-every-blessing", y:"gPKpkrqBwNs", w:"A hymn that calls the Lord the fount of every blessing and asks Him to keep our hearts close."}
],
"Rock": [
  {t:"Rock of Ages", b:"H", n:111, u:"study/manual/hymns/rock-of-ages", y:"GAfAko5dwoM", w:"A prayer to find shelter in Christ, the Rock."}
],
"Messias": [
  {t:"Go Tell It on the Mountain", b:"N", n:1208, u:"study/music/hymns-for-home-and-church/go-tell-it-on-the-mountain", y:"WAkykxUMJwM", w:"Andrew found the Messias and went straight to tell his brother. This spiritual tells us to do the same."}
],
"True Vine": [
  {t:"I Need Thee Every Hour", b:"H", n:98, u:"study/manual/hymns/i-need-thee-every-hour", w:"A branch lives only while it is joined to the vine. This hymn admits how constantly we need Him."}
],
"Branch": [
  {t:"Lo, How a Rose E’er Blooming", by:"An old German carol", y:"kU-E46o0sp0", w:"The carol sings of new growth from the stem of Jesse, the family line Jeremiah says the righteous Branch will come from."}
],
"Dayspring": [
  {t:"O Little Town of Bethlehem", b:"H", n:208, u:"study/manual/hymns/o-little-town-of-bethlehem", y:"w83FMlFQR-g", w:"Light comes quietly into a dark town, as Zacharias said the dayspring would."}
],
"The Lion of the Tribe of Judah": [
  {t:"Worthy Is the Lamb That Was Slain", by:"From Handel’s Messiah", y:"ngSsaSimi8A", w:"Revelation 5 announces the Lion, and a Lamb steps forward. Handel set the song of heaven from that same chapter."}
],
"The Bright and Morning Star": [
  {t:"Star Bright", b:"N", n:1204, u:"study/music/hymns-for-home-and-church/star-bright", w:"A newer Christmas hymn that waits for the new star and asks its light to shine in us."}
],
"I Am": [
  {t:"Guide Us, O Thou Great Jehovah", b:"H", n:83, u:"study/manual/hymns/guide-us-o-thou-great-jehovah", y:"seEIAH9g-QA", w:"Jehovah is the name tied to “I AM.” The hymn asks Him to lead us as He led Israel."}
],
"Son of Man": [
  {t:"Once in Royal David’s City", b:"H", n:205, u:"study/manual/hymns/once-in-royal-davids-city", w:"The carol dwells on how fully He shared our life as a child: the Son of Man, come to save."}
],
"Carpenter": [
  {t:"When Joseph Went to Bethlehem", b:"CS", n:38, u:"study/manual/childrens-songbook/when-joseph-went-to-bethlehem", w:"A children’s song that pictures Joseph the carpenter closing his shop and caring for Mary on the road to Bethlehem."}
],
"The Way, the Truth and the Life": [
  {t:"Jesus Is the Way", b:"N", n:1045, u:"study/music/hymns-for-home-and-church/jesus-is-the-way", w:"A newer hymn on Jesus’s own words: the way into the fold of God is through Him."}
],
"King of Israel": [
  {t:"The First Noel", b:"H", n:213, u:"study/manual/hymns/the-first-noel", y:"GW5_jqtITZg", w:"Each refrain announces the birth of the King of Israel."}
],
"Christ": [
  {t:"Oh, Come, All Ye Faithful", b:"H", n:202, u:"study/manual/hymns/oh-come-all-ye-faithful", y:"b0F_sVaSVqI", w:"The refrain invites us to come and adore Him, and names Him Christ the Lord."}
]
};
