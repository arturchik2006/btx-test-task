<script setup lang="ts">
import axios from "axios";
import { Button } from "primevue";
import { ref, onMounted, watch, useTemplateRef } from "vue";

import "primeicons/primeicons.css";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import InputText from "primevue/inputtext";
import Menu from "primevue/menu";
import AddUser from "@/components/windows/addUser.vue";
import EditUser from "@/components/windows/editUser.vue";
import DeleteUser from "@/components/windows/deleteUser.vue";

import { storeToRefs } from "pinia";
import { useAuthStore } from "@/store/store";

/* Modal */
const user = ref();

const isSelected = ref(false);
const isEditUserWindow = ref(false);
const isDelUserWindow = ref(false);

/* addUser */
const isAddUserWindow = ref(false);

const toggleAddUserWindow = () => {
  isAddUserWindow.value = !isAddUserWindow.value;
};

const closeAddUserWindow = () => {
  isAddUserWindow.value = false;
};

/* delUser */

const toggleDelUserWindow = () => {
  isDelUserWindow.value = !isDelUserWindow.value;
};

const closeDelUserWindow = () => {
  isDelUserWindow.value = false;
};

/* editUser */
const toggleEditUserWindow = () => {
  isEditUserWindow.value = !isEditUserWindow.value;
};

const closeEditUserWindow = () => {
  isEditUserWindow.value = false;
};
const menu = useTemplateRef("menu");

const toggle = ($event, id) => {
  user.value = getUser(id);
  menu.value?.toggle($event);
};

const getUser = (id) => {
  return allUsers.value.users.find((user) => user.id === id);
};
const items = ref([
  {
    label: "Редактировать",
    icon: "pi pi-pencil",
    command: () => {
      toggleEditUserWindow();
    },
  },
  {
    label: "Удалить",
    icon: "pi pi-trash",
    command: () => {
      toggleDelUserWindow();
    },
  },
]);
const { allUsers } = storeToRefs(useAuthStore());

const loadAllUser = async () => {
  try {
    let url = "";

    if (filters.value.q) {
      url = `https://dummyjson.com/users/search?q=${filters.value.q}&limit=${filters.value.limit}&skip=${filters.value.skip}`;
    } else {
      url = `https://dummyjson.com/users?limit=${filters.value.limit}&skip=${filters.value.skip}`;
    }

    const result = await axios.get(url);
    allUsers.value = result.data;
  } catch (error) {
    console.log(error.message);
  }
};

const LIMIT = 7;

const filters = ref({
  limit: LIMIT,
  skip: 0,
  sortBy: "",
  order: "",
  q: "",
});

const onPage = (data) => {
  filters.value.skip = data.page * LIMIT;
  loadAllUser();
};

const onSort = (data) => {
  filters.value.sortBy = data.sortField;
  filters.value.order = data.sortOrder === 1 ? "asc" : "desc";
  loadAllUser();
};

const searchText = ref("");
watch(searchText, (val) => {
  filters.value.q = val;
  filters.value.skip = 0;
  loadAllUser();
});

onMounted(() => {
  loadAllUser();
});
</script>

<template>
  <div class="users_block">
    <div class="header">
      <div class="header_info">
        <h1 class="header_info_title">Пользователи</h1>
        <p class="header_info_text">Управление пользователями системы</p>
      </div>
      <div class="header_action">
        <button @click="toggleAddUserWindow" class="btn btn-primary btn_add">
          <i class="pi pi-plus-circle"></i> Добавить пользователя
        </button>
      </div>
    </div>
    <div class="main">
      <div class="main_search">
        <InputText
          class="search"
          type="text"
          placeholder="Поиск по пользователям"
          v-model="searchText"
        >
        </InputText>
      </div>
      <div class="main_table">
        <DataTable
          :value="allUsers?.users"
          showGridlines
          tableStyle="min-width: 50rem"
          paginator
          @sort="onSort"
          :rows="LIMIT"
          lazy
          :sort-mode="'single'"
          alwaysShowPaginator
          :total-records="allUsers?.total"
          @page="onPage"
          :rowsPerPageOptions="[1, 2, 3, 4, 5, 6, 7]"
          responsive-layout="scroll"
          size="small"
        >
          <Column field="id" header="ID"></Column>
          <Column field="firstName" header="Пользователь"></Column>
          <Column field="email" header="Email"></Column>
          <Column field="birthDate" header="Дата рождения"></Column>
          <Column field="gender" header="Пол"></Column>
          <Column field="role" header="Роль"></Column>
          <Column field="phone" header="Номер телефона"></Column>
          <Column header="" style="width: 150px; text-align: center">
            <template #body="{ data }">
              <Button
                type="button"
                icon="pi pi-ellipsis-v"
                @click="($event) => toggle($event, data.id)"
                aria-haspopup="true"
                aria-controls="overlay_menu"
              />
              <Menu ref="menu" :id="data.id" :model="items" :popup="true" />
            </template>
          </Column>
        </DataTable>
      </div>
    </div>

    <!-- modal -->
    <div v-if="isEditUserWindow" class="EditUserModal">
      <EditUser @close-edit-window="closeEditUserWindow" :user="user" />
    </div>
    <div v-if="isDelUserWindow" class="DelUserModal">
      <DeleteUser @close-del-window="closeDelUserWindow" :user="user" />
    </div>
    <!-- addUser -->
    <div v-if="isAddUserWindow" class="addUserModal">
      <AddUser @close-add-window="closeAddUserWindow" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.users_block {
  gap: 40px;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
}

.header_info {
  gap: 20px;
  display: flex;
  flex-direction: column;
}

.header_info {
  &_title {
    color: #11181c;
    font-size: 36px;
    line-height: 40px;
  }

  &_text {
    color: #3f3f46;
    font-size: 18px;
    line-height: 28px;
  }
}

.btn_add {
  gap: 8px;
  display: flex;
  font-size: 16px;
  line-height: 24px;
  padding: 12px 24px;
  border-radius: 12px;
  align-items: center;
}

.main {
  gap: 20px;
  display: flex;
  flex-direction: column;
}

.search {
  width: 100%;
  font-size: 16px;
  line-height: 24px;
  color: #71717a;

  &:focus {
    border: 1px solid #71717a !important;
  }
}

.modal {
  padding: 150px;
  display: flex;
  flex-direction: column;
}

.modal_action {
  height: 40px;
  width: 165px;
}

.modal_btn {
  width: 100%;
  gap: 8px;
  display: flex;
  color: #3f3f46;
  padding: 10px 16px;
  align-items: center;
  background-color: white;
  border: 1px solid #d4d4d8;
}

.edit-btn {
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  border-bottom: 1px solid #d4d4d8;
}
.del-btn {
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  color: #f31260;
}
</style>
