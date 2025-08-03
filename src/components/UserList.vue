<template>
  <p>این لیست تعداد محدودی از مقالات منتشر شده را نمایش می‌دهد.</p>
  <div class="user-list">
    <h2>لیست مقالات</h2>

    <p v-if="loading" class="loading-text">در حال دریافت اطلاعات...</p>
    <p v-if="error" class="error">{{ error }}</p>

    <table v-if="articles.length">
      <thead>
        <tr>
          <th>عنوان</th>
          <th>نویسنده</th>
          <th>دسته‌بندی</th>
          <th>منتشر شده</th>
          <th>تاریخ انتشار</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="article in articles" :key="article.id">
          <td>{{ article.title }}</td>
          <td>{{ article.author }}</td>
          <td>{{ article.category }}</td>
          <td>{{ article.isPublished ? 'بله' : 'خیر' }}</td>
          <td>{{ new Date(article.publishedAt).toLocaleDateString() }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else>هیچ مقاله‌ای یافت نشد.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const articles = ref([])
const loading = ref(true)
const error = ref(null)

const fetchFakeArticles = () => {
  try {
    // داده‌های ساختگی مقالات
    articles.value = [
      {
        id: 1,
        title: 'آشنایی با Vue 3',
        author: 'علی رضایی',
        category: 'فرانت‌اند',
        isPublished: true,
        publishedAt: '2025-06-01T10:00:00Z',
      },
      {
        id: 2,
        title: 'راهنمای TypeScript',
        author: 'زهرا احمدی',
        category: 'برنامه‌نویسی',
        isPublished: false,
        publishedAt: '2025-07-10T12:30:00Z',
      },
      {
        id: 3,
        title: 'مقدمه‌ای بر GraphQL',
        author: 'محمد مرادی',
        category: 'API',
        isPublished: true,
        publishedAt: '2025-05-20T09:15:00Z',
      },
      {
        id: 4,
        title: 'اهمیت امنیت در توسعه وب',
        author: 'نسترن یوسفی',
        category: 'امنیت',
        isPublished: true,
        publishedAt: '2025-04-15T14:45:00Z',
      },
    ]
  } catch (err) {
    error.value = 'خطا در بارگذاری مقالات!'
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchFakeArticles)
</script>

<style scoped>
.user-list {
  width: 100%;
  max-width: none;
  margin: 50px auto;
  padding: 30px;
  background: #f9f9f9;
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: right;
  color: black;
  font-family: 'Arial', sans-serif;
  direction: rtl;
  box-sizing: border-box;
}

h2 {
  font-size: 24px;
  color: #2c3a54;
  margin-bottom: 20px;
}

.loading-text {
  color: #2c3a54;
  font-weight: bold;
}

.error {
  color: #e74c3c;
  font-size: 16px;
  margin-top: 10px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  box-sizing: border-box;
  border-radius: 10px;
  border: 2px solid #2c3a54;
}

th,
td {
  padding: 12px;
  border: 2px solid #2c3a54;
  text-align: right;
}

th {
  background-color: #2c3a54;
  color: white;
}

td {
  background-color: #fff;
}

td,
th {
  font-size: 14px;
}

tbody tr:nth-child(even) {
  background-color: #f9f9f9;
}

tbody tr:hover {
  background-color: #f1f1f1;
}

@media (max-width: 600px) {
  .user-list {
    padding: 20px;
    margin: 20px;
  }

  h2 {
    font-size: 20px;
  }

  td,
  th {
    font-size: 15px;
  }
}
</style>
