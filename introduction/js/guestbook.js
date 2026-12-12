const CommentCard = {
  props: ["comment"],
  methods: {
    stars(number) {
      return "★".repeat(number) + "☆".repeat(5 - number);
    }
  },
  template: `
    <div class="comment-card">
      <p class="comment-top">
        <b>{{ comment.name }}</b>
        <span class="comment-stars">{{ stars(comment.rating) }}</span>
      </p>
      <p class="comment-text">{{ comment.message }}</p>
      <p class="comment-info">
        {{ comment.date }}
        <span v-if="comment.favorite"> | Favorite part: {{ comment.favorite }}</span>
      </p>
    </div>
  `
};

const GuestBook = {
  components: { CommentCard },

  data() {
    return {
      name: "",
      rating: "",
      favorite: "",
      message: "",
      error: "",
      thanks: "",
      comments: []
    };
  },

  mounted() {
    let saved = localStorage.getItem("anikaGuestbook");
    if (saved) {
      this.comments = JSON.parse(saved);
    }
  },

  computed: {
    averageRating() {
      let total = 0;
      for (let comment of this.comments) {
        total = total + comment.rating;
      }
      return (total / this.comments.length).toFixed(1);
    }
  },

  methods: {
    addComment() {
      if (this.name.trim() === "" || this.rating === "" || this.message.trim() === "") {
        this.error = "Please fill in your name, your rating and your comment.";
        this.thanks = "";
        return;
      }

      this.comments.unshift({
        name: this.name.trim(),
        rating: Number(this.rating),
        favorite: this.favorite,
        message: this.message.trim(),
        date: new Date().toLocaleDateString()
      });

      localStorage.setItem("anikaGuestbook", JSON.stringify(this.comments));

      this.thanks = "Thank you for signing my guestbook, " + this.name.trim() + "!";
      this.error = "";

      this.name = "";
      this.rating = "";
      this.favorite = "";
      this.message = "";
    },

    clearComments() {
      this.comments = [];
      localStorage.removeItem("anikaGuestbook");
    }
  },

  template: `
    <div class="guestbook">
      <form class="guest-form" @submit.prevent="addComment">
        <label for="guestName" class="form-label">Your name</label>
        <input id="guestName" type="text" class="form-control" v-model="name" maxlength="40" placeholder="Example: Juan">

        <label for="guestRating" class="form-label">How do you like my website?</label>
        <select id="guestRating" class="form-select" v-model="rating">
          <option value="">Choose a rating</option>
          <option value="5">★★★★★ I love it!</option>
          <option value="4">★★★★☆ It's great</option>
          <option value="3">★★★☆☆ It's okay</option>
          <option value="2">★★☆☆☆ Needs work</option>
          <option value="1">★☆☆☆☆ I don't like it</option>
        </select>

        <label for="guestFavorite" class="form-label">Your favorite part (optional)</label>
        <select id="guestFavorite" class="form-select" v-model="favorite">
          <option value="">Choose a part</option>
          <option>About Me</option>
          <option>Hobbies</option>
          <option>Music Player</option>
          <option>Picture Gallery</option>
        </select>

        <label for="guestMessage" class="form-label">Your comment</label>
        <textarea id="guestMessage" class="form-control" rows="3" v-model="message" maxlength="300"
          placeholder="Write something nice :)"></textarea>

        <p class="text-danger" v-if="error">{{ error }}</p>
        <p class="text-success" v-if="thanks">{{ thanks }}</p>

        <button type="submit" class="btn95">✍ Sign Guestbook</button>
      </form>

      <div class="guest-list">
        <h3>Comments ({{ comments.length }})</h3>
        <p v-if="comments.length > 0">Average rating: <b>{{ averageRating }} / 5</b></p>
        <p v-else>No comments yet. Be the first to sign!</p>

        <comment-card v-for="comment in comments" :comment="comment"></comment-card>

        <button v-if="comments.length > 0" type="button" class="btn95" @click="clearComments">Clear comments</button>
      </div>
    </div>
  `
};

Vue.createApp({
  components: { GuestBook }
}).mount("#guestbookApp");
