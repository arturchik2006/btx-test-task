<script setup lang="ts">
import axios from "axios";

import { Button } from "primevue";
import { useToast } from "vue-toast-notification";

const toast = useToast();

const props = defineProps({
  user: Object,
});

const emit = defineEmits(["closeDelWindow"]);

const closeDelWindow = () => {
  emit("closeDelWindow");
};

const deleteUser = async () => {
  try {
    const result = await axios.delete(
      `https://dummyjson.com/users/${props.user.id}`
    );
    toast.success(`Пользователь ${props.user.firstName} успешно удален !`);
    closeDelWindow();
  } catch (error) {}
};
</script>

<template>
  <div class="modal_overlay">
    <div class="modal">
      <div @click="closeDelWindow" class="exit">
        <i class="pi pi-times exit_btn"></i>
      </div>
      <div class="modal_text">
        <h1 class="text_title">Удаление пользователя</h1>
        <p class="text_info">
          Вы уверены, что хотите удалить пользователя <br />
          <span class="person">{{ props.user.firstName }}</span>
        </p>
        <p class="text_warning">Данное действие отменить невозможно</p>
      </div>
      <div class="modal_actions">
        <Button
          @click="closeDelWindow"
          class="btn_cancel btn"
          type="submit"
          label="Не удалять"
        />
        <Button
          @click="deleteUser"
          class="btn_delete btn"
          type="submit"
          label="Да, удалить"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.modal_overlay {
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
}

.modal {
  gap: 40px;
  display: flex;
  max-height: auto;
  max-width: 565px;
  max-height: 420px;
  border-radius: 8px;
  position: relative;
  flex-direction: column;
  padding: 80px 60px 60px;
  background-color: white;
}

.exit {
  cursor: pointer;
  top: 38px;
  right: 38px;
  position: absolute;

  &_btn {
    color: #71717a;
    font-size: 1.3rem;
  }
}

.modal_text {
  gap: 20px;
  display: flex;
  font-size: 18px;
  line-height: 28px;
  text-align: center;
  align-items: center;
  flex-direction: column;
  color: #3f3f46;
}

.text_title {
  color: #11181c;
  font-size: 36px;
  line-height: 40px;
}

.person {
  color: #11181c;
  font-weight: 600;
}

.modal_actions {
  gap: 40px;
  display: flex;
}

.btn {
  font-size: 16px;
  line-height: 24px;

  border-radius: 12px;
  border: none !important;
}

.btn_cancel {
  padding: 12px 57px;
  color: #000000 !important;
  background-color: #d4d4d8;

  &:hover {
    background-color: #c4c4c4 !important;
  }
}

.btn_delete {
  color: #ffffff;
  padding: 12px 55px;
  background-color: #006fee;

  &:hover {
    background-color: #0068df !important;
  }
}
</style>
