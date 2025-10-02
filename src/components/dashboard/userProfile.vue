<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { Button } from "primevue";
import ChangePassword from "../windows/changePassword.vue";
import InputText from "primevue/inputtext";
import FloatLabel from "primevue/floatlabel";
const changePasswordWindow = ref(false);

const togglePassword = () => {
  changePasswordWindow.value = !changePasswordWindow.value;
};

const closedWindow = () => {
  changePasswordWindow.value = false;
};
/*  */
import axios from "axios";
import { storeToRefs } from "pinia";
import { useAuthStore } from "@/store/store";
import DatePicker from "primevue/datepicker";
import Dropdown from "primevue/dropdown";
const loading = ref();
const { fulluser, user } = storeToRefs(useAuthStore());

const formData = reactive({
  firstName: "",
  email: "",
  role: "",
  birthDate: null,
});

const roles = [
  { label: "admin", value: "admin" },
  { label: "user", value: "user" },
];

const loadInfoAboutUser = async () => {
  loading.value = true;
  try {
    const result = await axios.get("https://dummyjson.com/auth/me/", {
      headers: { Authorization: `Bearer ${user.value.accessToken}` },
    });
    fulluser.value = result.data;
    formData.firstName = fulluser.value.firstName;
    formData.email = fulluser.value.email;
    formData.role = fulluser.value.role;
    formData.birthDate = fulluser.value.birthDate;
  } catch (error) {
    console.log(error.message);
    console.log("111");
  } finally {
    loading.value = false;
  }
};

const changeInfoAboutUser = async () => {
  try {
    const result = await axios.put(
      `https://dummyjson.com/users/${user.value.id}`,
      {
        firstName: formData.firstName,
        email: formData.email,
        role: formData.role,
        birthDate: formData.birthDate,
      }
    );
    console.log(formData);
  } catch (error) {
    console.log(error.message);
  }
};

onMounted(async () => {
  await loadInfoAboutUser();
});
</script>

<template>
  <div v-if="loading || !fulluser" class="loading">
    <div class="lds-ring">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  </div>
  <div v-else class="profile">
    <div class="profile_header">
      <div class="person_info">
        <div class="person_image">
          <img class="image" :src="fulluser.image" alt="" />
        </div>
        <div class="person_text">
          <div class="person_role">
            {{ fulluser.role }}
          </div>
          <div class="person_data">
            <h1 class="person_name">
              {{ fulluser.firstName }} {{ fulluser.lastName }}
            </h1>
            <span class="person_email">{{ fulluser.email }}</span>
            <p class="person_birthDate">
              {{ fulluser.birthDate }}
              <span class="person_age">({{ fulluser.age }}лет)</span>
            </p>
          </div>
        </div>
      </div>
      <div class="changePassword">
        <span @click="togglePassword" class="change_active"
          >Изменить пароль</span
        >
        <div class="change_item" v-if="changePasswordWindow">
          <ChangePassword @close-window="closedWindow" />
        </div>
      </div>
    </div>
    <div class="profile_main">
      <div class="main_title">
        <h1 class="title">Личные данные</h1>
      </div>
      <div class="main_info">
        <div class="info_partOne">
          <FloatLabel>
            <InputText
              type="text"
              class="info_input"
              minlength="3"
              placeholder="Введите имя"
              v-model="formData.firstName"
            />
            <label class="input_title" for="over_label">ФИО</label>
          </FloatLabel>
          <FloatLabel>
            <InputText
              type="text"
              class="input_email info_input"
              minlength="3"
              placeholder="Введите email"
              v-model="formData.email"
            />
            <label class="input_title" for="over_label">Email</label>
          </FloatLabel>
        </div>
        <div class="info_partSec">
          <DatePicker
            class="input_birthdate info_input"
            v-model="formData.birthDate"
          />
          <Dropdown
            v-model="formData.role"
            :options="roles"
            optionLabel="label"
            optionValue="value"
            placeholder="Выберите роль"
            class="role_dropdown info_input"
            inputId="role"
          />
        </div>
      </div>
      <div class="main_action">
        <Button
          @click="changeInfoAboutUser"
          class="btn_save btn"
          type="submit"
          label="Сохранить изменения"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.profile {
  gap: 40px;
  display: flex;
  flex-direction: column;
}

.profile_header {
  padding: 40px;
  display: flex;
  border-radius: 8px;
  background-color: white;
  justify-content: space-between;
  box-shadow: 0px 1px 3px #0000001a;
}

.person_info {
  gap: 40px;
  display: flex;
  align-items: center;
}

.image {
  width: 160px;
  height: 160px;
  object-fit: cover;
}

.person_text {
  gap: 20px;
  display: flex;
  flex-direction: column;
}

.person_data {
  gap: 12px;
  display: flex;
  flex-direction: column;
}

.person_name {
  color: #11181c;
  font-size: 36px;
  line-height: 40px;
}

.person_email {
  color: #006fee;
  font-size: 18px;
  line-height: 28px;
}

.person_birthDate {
  color: #27272a;
  font-size: 18px;
  line-height: 28px;
}
.person_age {
  color: #52525b;
  font-size: 14px;
  line-height: 20px;
}

.change_active {
  cursor: pointer;
  font-size: 18px;
  line-height: 28px;
  color: #006fee;
}

.profile_main {
  padding: 40px;
  gap: 40px;
  display: flex;
  border-radius: 8px;
  flex-direction: column;
  background-color: white;
  box-shadow: 0px 1px 3px #0000001a;
}

.main_info {
  gap: 40px;
  display: flex;
  align-items: center;
}

.info_partOne,
.info_partSec {
  gap: 28px;
  display: flex;
  flex-direction: column;
}

.btn {
  font-size: 16px;
  line-height: 24px;
  padding: 12px 24px;
  border-radius: 12px;
  border: none !important;
}

.btn_save {
  color: #3f3f46 !important;
  background-color: #d4d4d8;

  &:hover {
    background-color: #c4c4c4 !important;
  }
}

/* loading */

.lds-ring,
.lds-ring div {
  box-sizing: border-box;
}
.lds-ring {
  color: #46dff0;
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
}
.lds-ring div {
  box-sizing: border-box;
  display: block;
  position: absolute;
  width: 64px;
  height: 64px;
  margin: 8px;
  border: 8px solid currentColor;
  border-radius: 50%;
  animation: lds-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  border-color: currentColor transparent transparent transparent;
}
.lds-ring div:nth-child(1) {
  animation-delay: -0.45s;
}
.lds-ring div:nth-child(2) {
  animation-delay: -0.3s;
}
.lds-ring div:nth-child(3) {
  animation-delay: -0.15s;
}
@keyframes lds-ring {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
