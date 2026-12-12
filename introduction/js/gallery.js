const folder = "https://raw.githubusercontent.com/APCamsilvestre140342/APCamsilvestre140342-webprog-CS251_IT253-html-lessons/refs/heads/feature/4_AMS_customize_my_website/introduction/pictures/";

const photos = [
  { file: "Buwan ng Wika.jpg", title: "Buwan ng Wika Elementary", cat: "elem" },
  { file: "Secretary Elementary.jpg", title: "Secretary Elementary", cat: "elem" },
  { file: "Girl Scout Picture.jpg", title: "Girl Scout", cat: "elem" },
  { file: "Girl Scout With Uniform.jpg", title: "Girl Scout with Uniform", cat: "elem" },
  { file: "Elementary Muse.jpg", title: "Elementary Muse", cat: "elem" },
  { file: "Muse Kinder.jpg", title: "Muse Kinder", cat: "elem" },
  { file: "Officer Elementary.jpg", title: "Officer Elementary", cat: "elem" },
  { file: "YMCA Elementary.jpg", title: "YMCA Elementary", cat: "elem" },
  { file: "Muse Elementary.jpg", title: "Muse Elementary", cat: "elem" },
  { file: "Elementary UN Day.jpg", title: "Elementary UN Day", cat: "elem" },
  { file: "Ms. Earth High School.jpg", title: "Ms. Earth High School", cat: "hs" },
  { file: "With Asuka Sensei.jpg", title: "With Asuka Sensei", cat: "hs" },
  { file: "G10_AWARD.jpg", title: "Grade 10 Award", cat: "hs" },
  { file: "G10_Recognition.jpg", title: "Grade 10 Recognition", cat: "hs" },
  { file: "Award.jpg", title: "Award", cat: "hs" },
  { file: "Dancers.jpg", title: "Dancers", cat: "hs" },
  { file: "Poster Making.jpg", title: "Poster Making", cat: "hs" },
  { file: "slogan making contest .jpg", title: "Slogan Making Contest", cat: "hs" },
  { file: "Intrams.jpg", title: "Intrams", cat: "hs" },
  { file: "Ms. Malaysia Muse.jpg", title: "Ms. Malaysia Muse Senior High", cat: "shs" },
  { file: "Graduation Picture.jpg", title: "Senior High Graduation", cat: "shs" },
  { file: "RMMO Officer Snioer High.jpg", title: "RMMO Officer Senior High", cat: "shs" },
  { file: "UN Muse Senior High.jpg", title: "UN Muse Senior High", cat: "shs" },
  { file: "BONDING.jpg", title: "Bonding", cat: "shs" },
  { file: "ACQUITANCE PARTY.jpg", title: "Acquaintance Party", cat: "shs" },
  { file: "Graduation 2024.jpg", title: "Graduation 2024", cat: "shs" },
  { file: "RECOGNITION.jpg", title: "Recognition", cat: "shs" },
  { file: "SHS RECOGNITION.jpg", title: "Senior High Recognition", cat: "shs" },
  { file: "SHS_RECOGNITION.jpg", title: "Senior High Recognition Day", cat: "shs" },
  { file: "seniors gala night.jpg", title: "Seniors Gala Night", cat: "shs" },
  { file: "SENIORS_GALA NIGHT.jpg", title: "Seniors Gala Night with Friends", cat: "shs" },
  { file: "RED CROSS OFFICERS.jpg", title: "Red Cross Officers", cat: "shs" },
  { file: "SWIMMING WITH OUR TEACHER.jpg", title: "Swimming with Our Teacher", cat: "shs" },
  { file: "G11.jpg", title: "Grade 11", cat: "shs" },
  { file: "G11 (2).jpg", title: "Grade 11 Classmates", cat: "shs" },
  { file: "G11_Recognition.jpg", title: "Grade 11 Recognition", cat: "shs" },
  { file: "G12_Recognition Day .jpg", title: "Grade 12 Recognition Day", cat: "shs" },
  { file: "RMMO_Officers.jpg", title: "RMMO Officers", cat: "shs" },
  { file: "RMMO Officers.jpg", title: "RMMO Officers 2", cat: "shs" },
  { file: "RMMO_ Officers.jpg", title: "RMMO Officers 3", cat: "shs" },
  { file: "Red_Cross Officers.jpg", title: "Red Cross Officers 2", cat: "shs" },
  { file: "Red Cross Event.jpg", title: "Red Cross Event", cat: "shs" },
  { file: "FROSHNIGHT2025.jpg", title: "Frosh Night 2025", cat: "college" },
  { file: "FROSHNIGHT_2025.jpg", title: "Frosh Night 2025 with Friends", cat: "college" },
  { file: "PICTURE with Mr. Harley Sy.jpg", title: "With Mr. Harley Sy", cat: "college" },
  { file: "WITH MY PRETTY TEACHER.jpg", title: "With My Pretty Teacher", cat: "college" },
  { file: "WITH SCHOLAR FRIENDS.jpg", title: "With Scholar Friends", cat: "college" },
  { file: "SM Christmas Party.jpg", title: "SM Christmas Party", cat: "college" },
  { file: "ICT 201.jpg", title: "ICT 201", cat: "college" },
  { file: "With Fumiya and Friends.jpg", title: "With Fumiya and Friends", cat: "college" },
  { file: "With Fumiya_PBB HOUSEMATE.jpg", title: "With Fumiya - PBB Housemate", cat: "college" },
  { file: "https://manilatimes.net/manilatimes/uploads/images/2025/07/21/684848.jpg", title: "Me with My Sister", cat: "family" },
  { file: "JPCS Post About Me.jpg", title: "JPCS Post About Me", cat: "family" },
  { file: "FAMILY.jpg", title: "Family", cat: "family" },
  { file: "_FAMILY.jpg", title: "Family Picture", cat: "family" },
  { file: "WITH MY FRIENDS.jpg", title: "With My Friends", cat: "family" }
];

function photoSrc(photo) {
  if (photo.file.startsWith("http")) {
    return photo.file;
  }
  return folder + encodeURI(photo.file);
}

const PhotoCard = {
  props: ["photo"],
  emits: ["open"],
  methods: { photoSrc },
  template: `
    <a class="frame" :href="photoSrc(photo)" @click.prevent="$emit('open', photo)">
      <img :src="photoSrc(photo)" :alt="photo.title" width="200" loading="lazy">
      <span class="frame-title">{{ photo.title }}</span>
    </a>
  `
};

const PhotoGallery = {
  components: { PhotoCard },

  data() {
    return {
      photos: photos,
      category: "all",
      selected: photos[0],
      filters: [
        { name: "All", cat: "all" },
        { name: "Elementary", cat: "elem" },
        { name: "High School", cat: "hs" },
        { name: "Senior High", cat: "shs" },
        { name: "College", cat: "college" },
        { name: "Family", cat: "family" }
      ]
    };
  },

  computed: {
    shownPhotos() {
      if (this.category === "all") {
        return this.photos;
      }
      return this.photos.filter(photo => photo.cat === this.category);
    },

    rows() {
      let rows = [];
      for (let i = 0; i < this.shownPhotos.length; i += 4) {
        rows.push(this.shownPhotos.slice(i, i + 4));
      }
      return rows;
    }
  },

  methods: {
    photoSrc,

    countPhotos(cat) {
      if (cat === "all") {
        return this.photos.length;
      }
      return this.photos.filter(photo => photo.cat === cat).length;
    },

    openPhoto(photo) {
      this.selected = photo;
      let popup = bootstrap.Modal.getOrCreateInstance(document.getElementById("photoModal"));
      popup.show();
    }
  },

  template: `
    <div class="filters">
      <button v-for="f in filters" type="button" class="filter" :class="{ active: f.cat === category }"
        @click="category = f.cat">
        {{ f.name }} <span class="badge rounded-pill bg-light text-dark">{{ countPhotos(f.cat) }}</span>
      </button>
    </div>

    <table border="1" cellpadding="8" cellspacing="0" width="100%">
      <caption><b>My pictures</b></caption>
      <tbody>
        <tr v-for="row in rows">
          <td class="photo" v-for="photo in row" align="center" valign="top">
            <photo-card :photo="photo" @open="openPhoto"></photo-card>
          </td>
          <td v-for="n in 4 - row.length"></td>
        </tr>
      </tbody>
    </table>

    <div class="modal fade" id="photoModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content photo-modal">
          <div class="modal-header">
            <h5 class="modal-title">{{ selected.title }}</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center">
            <img :src="photoSrc(selected)" :alt="selected.title" class="img-fluid rounded">
          </div>
          <div class="modal-footer">
            <a class="btn btn-outline-secondary" :href="photoSrc(selected)" target="_blank" rel="noopener noreferrer">Open full size ↗</a>
            <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  `
};

Vue.createApp({
  components: { PhotoGallery }
}).mount("#galleryApp");
