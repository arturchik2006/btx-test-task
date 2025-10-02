<script setup lang="ts">
import { onMounted, ref, useTemplateRef, watch } from "vue";

import Menu from "primevue/menu";
import "primeicons/primeicons.css";
import Button from "primevue/button";

import Column from "primevue/column";
import DataTable from "primevue/datatable";
import AddAdmin from "@/components/windows/addAdmin.vue";
import EditUser from "@/components/windows/editUser.vue";
import DeleteUser from "@/components/windows/deleteUser.vue";
const isAddAdminWindow = ref(false);
const isEditUserWindow = ref(false);
const isDelUserWindow = ref(false);
/* addAdmin */
const toggleAddAdminWindow = () => {
  isAddAdminWindow.value = !isAddAdminWindow.value;
};

const closeAddAdminWindow = () => {
  isAddAdminWindow.value = false;
};

/* Modal */
const user = ref();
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
const { allAdmins } = storeToRefs(useAuthStore());

const getUser = (id) => {
  return allAdmins.value.users.find((user) => user.id === id);
};

const menu = useTemplateRef("menu");

const toggle = ($event, id) => {
  user.value = getUser(id);
  menu.value?.toggle($event);
};
import { InputText } from "primevue";
import { useAuthStore } from "@/store/store";
import { storeToRefs } from "pinia";
import axios from "axios";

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

const LIMIT = 7;

const filters = ref({
  limit: LIMIT,
  skip: 0,
  sortBy: "",
  order: "",
  q: "",
});

const loadAllAdmins = async () => {
  try {
    let url = filters.value.q
      ? `https://dummyjson.com/users/search?q=${filters.value.q}`
      : `https://dummyjson.com/users`;

    const result = await axios.get(url);
    // фильтруем по роли 'admin' после поиска
    const admins = result.data.users.filter((u) => u.role === "admin");

    allAdmins.value = {
      users: admins,
      total: admins.length,
    };
  } catch (error) {
    console.log(error);
  }
};

const onPage = (data) => {
  filters.value.skip = data.page * LIMIT;
  loadAllAdmins();
};

const onSort = (data) => {
  filters.value.sortBy = data.sortField;
  filters.value.order = data.sortOrder === 1 ? "asc" : "desc";
  loadAllAdmins();
};

const searchText = ref("");
watch(searchText, (val) => {
  filters.value.q = val;
  filters.value.skip = 0;
  loadAllAdmins();
});

onMounted(() => {
  loadAllAdmins();
});
</script>

<template>
  <div class="admins_block">
    <div class="header">
      <div class="header_info">
        <h1 class="header_info_title">Администраторы</h1>
        <p class="header_info_text">Управление администраторами системы</p>
      </div>
      <div class="header_action">
        <button @click="toggleAddAdminWindow" class="btn btn-primary btn_add">
          <i class="pi pi-plus-circle"></i>
          Добавить администратора
        </button>
      </div>
    </div>
    <div class="main">
      <div class="main_search">
        <InputText
          class="search"
          type="text"
          placeholder="Поиск по администраторам"
          v-model="searchText"
        >
        </InputText>
      </div>
      <div class="main_table">
        <DataTable
          :value="allAdmins?.users"
          showGridlines
          tableStyle="min-width: 50rem"
          paginator
          @sort="onSort"
          :rows="LIMIT"
          lazy
          :sort-mode="'single'"
          alwaysShowPaginator
          :total-records="allAdmins?.total"
          @page="onPage"
          :rowsPerPageOptions="[1, 2, 3, 4, 5, 6, 7]"
          responsive-layout="scroll"
          size="small"
        >
          <Column field="firstName" header="Администратор"></Column>
          <Column field="email" header="Email"></Column>
          <Column field="birthDate" header="Дата рождения"></Column>
          <Column field="gender" header="Пол"></Column>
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
    <div v-if="isAddAdminWindow" class="addAdminModal">
      <AddAdmin @close-add-admin-window="closeAddAdminWindow" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.admins_block {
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

.btn_add {
  gap: 8px;
  display: flex;
  font-size: 16px;
  line-height: 24px;
  padding: 12px 24px;
  border-radius: 12px;
  align-items: center;
}
</style>
