<script setup lang="ts">
import axios from "axios";
import "primeicons/primeicons.css";
import { storeToRefs } from "pinia";
import Column from "primevue/column";
import { useRoute } from "vue-router";
import DataTable from "primevue/datatable";

import { useAuthStore } from "@/store/store";
import { onMounted, reactive, ref } from "vue";
const { allComments } = storeToRefs(useAuthStore());

const route = useRoute();

const userId = route.params.id;

const postTitle = ref();

const loading = ref(false);

const LIMIT = 5;

const loadUserPost = async () => {
  try {
    const result = await axios(`https://dummyjson.com/posts/${userId}`);
    postTitle.value = result.data;
  } catch (error) {}
};

const loadComments = async () => {
  loading.value = true;
  try {
    const result = await axios(
      `https://dummyjson.com/posts/${userId}/comments`
    );
    allComments.value = result.data;
    loading.value = false;
  } catch (error) {
    console.log(error);
  }
};

onMounted(() => {
  loadComments();
  loadUserPost();
});
</script>

<template>
  <div v-if="loading" class="loading">
    <div class="lds-ring">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  </div>
  <div v-else class="wrapper">
    <div class="header">
      <div class="back">
        <router-link class="back_url" :to="{ name: 'usersPosts' }"
          ><p class="back_to_posts">
            <i class="pi pi-arrow-left"></i>Назад к списку публикаций
          </p></router-link
        >
      </div>
      <div class="header_text">
        <h1 class="header_title">Комментарии к посту</h1>
        <p class="post_title">
          {{ postTitle?.title }}
        </p>
      </div>
    </div>
    <div class="main">
      <div class="main_table">
        <DataTable
          :value="allComments?.comments"
          showGridlines
          tableStyle="min-width: 50rem"
          paginator
          :rows="LIMIT"
          lazy
          :total-records="allComments?.total"
          :sort-mode="'single'"
          alwaysShowPaginator
          size="small"
        >
          <Column field="body" header="Коментарий"></Column>
          <Column field="id" header="Автор ID"></Column>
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
  gap: 40px;
  display: flex;
  flex-direction: column;
}

.back_to_posts {
  gap: 8px;
  display: flex;
  align-items: center;
}

.back_url {
  text-decoration: none;
  cursor: pointer;
  color: #52525b;
  font-size: 16px;
  line-height: 24px;
}

.header_text {
  gap: 20px;
  display: flex;
  flex-direction: column;
}

.header_title {
  color: #11181c;
  font-size: 36px;
  line-height: 40px;
}

.post_title {
  color: #3f3f46;
  font-size: 18px;
  line-height: 28px;
}

.main {
  gap: 20px;
  display: flex;
  flex-direction: column;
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
