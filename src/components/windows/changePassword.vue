<script setup lang="ts">
import { reactive } from "vue";
import { Button } from "primevue";

import "primeicons/primeicons.css";
import InputText from "primevue/inputtext";
import FloatLabel from "primevue/floatlabel";

import { useToast } from "vue-toast-notification";

const emit = defineEmits(["closeWindow"]);
const closeModal = () => {
  emit("closeWindow");
};

const formData = reactive({
  oldPassword: "",
  newPassword: "",
});

const toast = useToast();

const savePassword = () => {
  if (!formData.oldPassword || !formData.newPassword) {
    toast.error("Заполните все поля !");
  } else {
    closeModal();
    toast.success("Вы успешно сменили пароль !");
  }
};
</script>

<template>
  <div class="modal-overlay">
    <div class="modal">
      <div @click="closeModal" class="exit">
        <i class="pi pi-times exit_btn"></i>
      </div>
      <div class="modal_header">
        <h1 class="modal_title">Изменение пароля</h1>
      </div>
      <div class="modal_inputs">
        <FloatLabel>
          <InputText
            v-model="formData.oldPassword"
            type="text"
            class="current_password modal_input"
            placeholder="Введите текущий пароль"
          />
          <label class="input_title" for="over_label">Текущий пароль</label>
        </FloatLabel>
        <FloatLabel>
          <InputText
            v-model="formData.newPassword"
            type="password"
            class="new_password modal_input"
            minlength="6"
            placeholder="Введите новый пароль"
          />
          <label class="input_title" for="over_label">Новый пароль</label>
        </FloatLabel>
      </div>
      <div class="modal_actions">
        <Button
          @click="closeModal"
          class="btn_cancel btn"
          type="submit"
          label="Отмена"
        />
        <Button
          @click="savePassword"
          class="btn_save btn"
          type="submit"
          label="Сохранить"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
  box-shadow: 0px 1px 3px #0000001a;
}

.modal {
  gap: 40px;
  display: flex;
  padding: 90px 60px 60px;
  max-width: 565px;
  max-height: 468px;
  border-radius: 8px;
  position: relative;
  align-items: center;
  flex-direction: column;
  background-color: white;
}

.exit {
  cursor: pointer;
  top: 38px;
  right: 38px;
  position: absolute;
}

.pi-times {
  color: #71717a;
  font-size: 1.3rem;
}

.modal_title {
  color: #11181c;
  font-size: 36px;
  font-weight: 600;
  line-height: 40px;
}

.modal_inputs {
  width: 100%;
  gap: 40px;
  display: flex;
  flex-direction: column;
}

.modal_input {
  width: 100%;
  font-size: 16px;
  line-height: 24px;
  color: #71717a;
  border: solid 2px #e4e4e7;

  &:focus {
    border: solid 2px #e4e4e7 !important;
  }
}

.input_title {
  color: #52525b;
  font-size: 12px;
  line-height: 16px;

  &:focus {
    color: inherit !important;
  }
}

.modal_actions {
  gap: 40px;
  display: flex;
}

.btn {
  font-size: 16px;
  line-height: 24px;
  padding: 12px 70px;
  border-radius: 12px;
  border: none !important;
}

.btn_cancel {
  color: #000000 !important;
  background-color: #d4d4d8;

  &:hover {
    background-color: #c4c4c4 !important;
  }
}

.btn_save {
  color: #ffffff;
  padding: 12px 60px;
  background-color: #006fee;

  &:hover {
    background-color: #0068df !important;
  }
}
</style>
