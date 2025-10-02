import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore(
  "auth",
  () => {
    const user = ref();
    const fulluser = ref({
      image: "",
      role: "",
      firstName: "",
      lastName: "",
      email: "",
      birthDate: "",
      age: 0,
    });
    const allUsers = ref();
    const allAdmins = ref();

    const allComments = ref();
    return {
      user,
      fulluser,
      allUsers,
      allAdmins,
      allComments,
    };
  },
  {
    persist: {
      storage: localStorage,
    },
  }
);
