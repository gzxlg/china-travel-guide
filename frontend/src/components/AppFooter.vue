<template>
  <footer class="app-footer">
    <div class="footer-content">
      <div class="footer-section">
        <h4>{{ $t('app.title') }}</h4>
        <p>{{ $t('app.subtitle') }}</p>
      </div>

      <div class="footer-section">
        <h4>{{ $t('footer.about') }}</h4>
        <ul>
          <li><a href="#">{{ $t('footer.about') }}</a></li>
          <li><a href="#">{{ $t('footer.contact') }}</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>{{ $t('footer.privacy') }}</h4>
        <ul>
          <li><a href="#">{{ $t('footer.privacy') }}</a></li>
          <li><a href="#">{{ $t('footer.terms') }}</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>{{ $t('footer.copyright') }}</p>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.app-footer {
  background-color: #2c3e50;
  color: #ecf0f1;
  padding: 40px 20px 20px;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-section h4 {
  color: #fff;
  margin-bottom: 15px;
  font-size: 16px;
}

.footer-section p {
  color: #bdc3c7;
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 10px;
}

.footer-section ul li a {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-section ul li a:hover {
  color: #fff;
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #34495e;
}

.footer-bottom p {
  color: #95a5a6;
  margin: 0;
}
</style>
