<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const formatPrice = (price, currency) => {
  const numPrice = Number(price);
  return `${currency} ${numPrice.toLocaleString("id-ID")}`;
};

const truncateText = (text, length) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
};
</script>

<template>
  <a
    :href="product.url"
    target="_blank"
    style="text-decoration: none; color: inherit"
  >
    <div
      style="
        border: 1px solid #e0e0e0;
        border-radius: 12px;
        overflow: hidden;
        background: white;
        transition: transform 0.2s, box-shadow 0.2s;
        height: 100%;
        display: flex;
        flex-direction: column;
      "
      @mouseenter="
        $event.currentTarget.style.transform = 'translateY(-5px)';
        $event.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
      "
      @mouseleave="
        $event.currentTarget.style.transform = 'translateY(0)';
        $event.currentTarget.style.boxShadow = 'none';
      "
    >
      <!-- Product Image -->
      <div
        style="
          width: 100%;
          aspect-ratio: 1;
          overflow: hidden;
          background: #f8f8f8;
        "
      >
        <img
          :src="product.image"
          :alt="product.name"
          style="width: 100%; height: 100%; object-fit: cover"
        />
      </div>

      <!-- Product Info -->
      <div
        style="padding: 20px; flex: 1; display: flex; flex-direction: column"
      >
        <h3
          style="
            margin: 0 0 10px 0;
            font-size: 1.1rem;
            color: #2c3e50;
            line-height: 1.4;
          "
        >
          {{ product.name }}
        </h3>

        <p
          style="
            color: #7f8c8d;
            font-size: 0.9rem;
            margin: 0 0 15px 0;
            line-height: 1.5;
            flex: 1;
          "
        >
          {{ truncateText(product.description, 120) }}
        </p>

        <!-- Price -->
        <div style="margin-top: auto">
          <p
            style="
              font-weight: bold;
              color: #e74c3c;
              font-size: 1.2rem;
              margin: 0;
            "
          >
            {{ formatPrice(product.price, product.currency) }}
          </p>
        </div>
      </div>
    </div>
  </a>
</template>
