<script setup lang="ts">
import axios from "axios";
import { Button } from "primevue";
import "primeicons/primeicons.css";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import InputText from "primevue/inputtext";
import { onMounted, ref, watch } from "vue";

const loading = ref(false);

const LIMIT = 7;

const filters = ref({
  limit: LIMIT,
  skip: 0,
  sortBy: "",
  order: "",
  q: "",
});

const posts = ref();

const loadPosts = async () => {
  loading.value = true;
  try {
    const url = filters.value.q
      ? "https://dummyjson.com/posts/search"
      : "https://dummyjson.com/posts";
    const params = filters.value.q
      ? { q: filters.value.q, limit: LIMIT, skip: filters.value.skip }
      : filters.value;
    const result = await axios.get(url, { params });
    posts.value = result.data;
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
};

const onPage = (data) => {
  filters.value.skip = data.page * LIMIT;
  loadPosts();
};

const onSort = (data) => {
  filters.value.sortBy = data.sortField;
  filters.value.order = data.sortOrder === 1 ? "asc" : "desc";
  loadPosts();
};

onMounted(() => {
  loadPosts();
});

const searchText = ref("");
watch(searchText, (val) => {
  filters.value.q = val;
  filters.value.skip = 0;
  loadPosts();
});
</script>

<template>
  <div class="wrapper">
    <div class="header">
      <h1 class="title">Публикации</h1>
      <p class="text">Управление публикациями пользователей</p>
    </div>
    <div class="main">
      <div class="main_search">
        <InputText
          class="search"
          type="text"
          placeholder="Поиск по публикациям"
          v-model="searchText"
        >
        </InputText>
      </div>
      <div class="main_table">
        <DataTable
          :value="posts?.posts"
          showGridlines
          tableStyle="min-width: 50rem"
          paginator
          @sort="onSort"
          :rows="LIMIT"
          lazy
          :sort-mode="'single'"
          alwaysShowPaginator
          :total-records="posts?.total"
          :rowsPerPageOptions="[1, 2, 3, 4, 5, 6, 7]"
          responsive-layout="scroll"
          @page="onPage"
          size="small"
        >
          <Column field="id" header="ID" sortable></Column>
          <Column field="title" header="Пост" sortable></Column>
          <Column field="views" header="Просмотры" sortable></Column>
          <Column field="reactions.likes" header="Лайки" sortable></Column>
          <Column
            field="reactions.dislikes"
            header="Дизлайки"
            sortable
          ></Column>
          <Column header="Действия" style="width: 150px; text-align: center">
            <template #body="{ data }">
              <router-link :to="`posts/${data.id}`">
                <Button icon="pi pi-external-link" text rounded />
              </router-link>
            </template>
          </Column>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  gap: 40px;
  display: flex;
  flex-direction: column;
}

.header {
  gap: 20px;
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 36px;
  line-height: 40px;
  color: #11181c;
}

.text {
  font-size: 18px;
  line-height: 28px;
  color: #3f3f46;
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
</style>
