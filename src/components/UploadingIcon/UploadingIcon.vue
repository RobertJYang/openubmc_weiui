<script setup lang="ts"></script>
<template>
  <div>
    <svg
      preserveAspectRatio="xMinYMin"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 24 24"
      width="24"
      height="24"
    >
      <image
        id="image"
        width="24"
        height="24"
        xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAsdJREFUSEu1lUtIlFEUx393Rp0UrTQLmgorS9EgF4FtAqFWriypTIla9FxEFLlwiDZtlMhNtrCEFiKJoVQYUdADCQxdWPaycKKMtEjT8JHO6MyN+935nG90RmcIZ/PBnXvP75z/eQmW+Ceisu+SuUjyAGfg/gCCbirFh8XeRwZckw4GOAOcRrIlrCGBG6jFyXXOCk+4O+EBLrkTSROSDPNRehKsXQ7TPugbgckZizlBH4ISKkXHXMh8gEvux08D4EiwQ2keHNgOOavBbgOb0N/eIajrhOa34PEZZj3YOEylaLZCQgHKcz9tynhmGtQUwcZUeD0AT9zacwXdlAZFubBjHbh/w6FG+DoyCymwRhIEaM0/KVk2p0H9QRACrrTB/Qip3J0JdcU6osJb0DMIKLmcZJs5CQIq5AUkV5WHTWWwKglKG6F/dOE6yVgJz0/CzzEouAHTfgNSTpWoVi+tgF5VLUrz87vg8lN48HGxItT/F2bBvSNwrAUaXhlW3VSJrUGAqnM/79VBQwlMeOHU3eiMm7eUXF398GcqcGJjm+oTHUGFLEVyOzURWo9CTTs0vYkNMO+2oIwq0WgCDP2z0+FmMbgeQfu3/wYYeQgBZKVD7T64+BhexggwkylNvwKJnifRnTKo7YCWd7FFYA80oOp0AxIikSXJKoJxD5Q/jA2wLA6knO1qCEmyTrRRpntz4UQ+VL+AZ5+jg8TZwGEHr2+2D+aUqQYYiY636RGR4oBzrTA4sTBESZPsAJ9fl3dAnjCNZhkVG1bApT3gnYH6Luj8Hh6SnABJ8VqWMQ/4lfWIo0LZsAw7Zwocz9eR9PyC7h86GqWzIw5MzYcn9fmMGhF6okYYdqaTlnGttM1fDzlrtAyjUzDu1d+hv/BlGEYmA7JENa6DkHkLR0mRGK8jUFoHdoB+EdPCMSFLujLn5nRJln50LbDorX8jRBooHDS1GwAAAABJRU5ErkJggg=="
      ></image>
    </svg>
  </div>
</template>
<style lang="scss" scoped>
#image {
  transform-origin: center center;
  animation: animationPillar 1.5s infinite linear;
}
@keyframes animationPillar {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
}
</style>
