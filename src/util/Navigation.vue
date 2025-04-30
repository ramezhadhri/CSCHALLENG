<template>
  <nav class="h-16 border-b border-gray-200 bg-white shadow-sm">
    <div class="mx-auto flex h-full max-w-screen-xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <RouterLink to="/home" class="flex items-center" aria-label="Go to Homepage">
        <h1 class="text-3xl sm:text-4xl font-bold text-[#3498DB]">
          Neo<span class="text-[#2ECC71]">Sign</span>
        </h1>
      </RouterLink>

      <!-- Desktop Right Side Items -->
      <div class="hidden items-center gap-4 lg:flex">
        <!-- Notification Button & Dropdown -->
        <div ref="notificationContainer" class="relative">
          <button
            @click="toggleNotificationDropdown"
            type="button"
            class="relative inline-flex items-center rounded-lg p-2 text-sm font-medium text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-label="View notifications"
            :aria-expanded="isNotificationDropdownOpen"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
            <span class="sr-only">Notifications</span>
            <div v-if="notifications.length > 0" class="absolute -end-1 -top-1 inline-flex size-5 items-center justify-center rounded-full border-2 border-white bg-red-500 text-xs font-bold text-white">
              {{ notifications.length }}
            </div>
          </button>
          <transition name="fade">
            <div v-if="isNotificationDropdownOpen" class="absolute right-0 top-full mt-2 w-72 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
              <p class="px-4 py-2 text-sm font-medium text-gray-900">Notifications</p>
              <ul role="menu" aria-orientation="vertical">
                <li v-if="notifications.length === 0" class="block px-4 py-2 text-sm text-gray-500 text-center">
                  Aucune nouvelle notification
                </li>
                <li v-for="(notification, index) in notifications" :key="index">
                  <a href="#" @click.prevent="handleNotificationClick(notification, index)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">
                    {{ notification }}
                  </a>
                </li>
              </ul>
            </div>
          </transition>
        </div>

        <!-- Profile Button & Dropdown -->
        <div ref="profileDropdownContainer" class="relative">
          <button
            @click="toggleProfileDropdown"
            type="button"
            class="flex items-center gap-2 rounded-full p-1 text-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
            aria-label="User menu"
            :aria-expanded="isProfileDropdownOpen"
          >
            <span class="inline-flex size-9 items-center justify-center rounded-full bg-[#3498DB] font-semibold text-white">
              {{ initials }}
            </span>
            <span class="hidden sm:inline font-medium text-gray-700">{{ fullName }}</span>
            <svg class="hidden h-5 w-5 text-gray-500 sm:inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
          <transition name="fade">
            <div v-if="isProfileDropdownOpen" class="absolute right-0 top-full z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
              <div class="border-b border-gray-200 px-4 py-3">
                <p class="text-sm font-medium text-gray-900">{{ fullName }}</p>
                <p class="truncate text-xs text-gray-500">{{ email }}</p>
              </div>
              <ul role="menu" aria-orientation="vertical">
                <li>
                  <RouterLink to="/info" @click="closeProfileDropdown" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Mon Profile</RouterLink>
                </li>
                <li>
                  <RouterLink to="/signature" @click="closeProfileDropdown" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Mes Signatures</RouterLink>
                </li>
                <li>
                  <a href="#" @click.prevent="logout" class="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100" role="menuitem">
                    Déconnexion
                  </a>
                </li>
              </ul>
            </div>
          </transition>
        </div>
      </div>

      <!-- Mobile Area -->
      <div class="flex items-center lg:hidden">
        <!-- Mobile Notification -->
        <div ref="mobileNotificationContainer" class="relative">
          <button
            @click="toggleNotificationDropdown"
            type="button"
            class="relative inline-flex items-center rounded-lg p-2 mr-2 text-sm font-medium text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-label="View notifications mobile"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
            <div v-if="notifications.length > 0" class="absolute -end-1 -top-1 inline-flex size-5 items-center justify-center rounded-full border-2 border-white bg-red-500 text-xs font-bold text-white">
              {{ notifications.length }}
            </div>
            <transition name="fade">
              <div v-if="isNotificationDropdownOpen" class="absolute right-0 top-full mt-2 w-72 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <p class="px-4 py-2 text-sm font-medium text-gray-900">Notifications</p>
                <ul>
                  <li v-if="notifications.length === 0" class="px-4 py-2 text-center text-sm text-gray-500">Aucune notification</li>
                  <li v-for="(notification, index) in notifications" :key="index">
                    <a href="#" @click.prevent="handleNotificationClick(notification, index)" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{{ notification }}</a>
                  </li>
                </ul>
              </div>
            </transition>
          </button>
        </div>

        <!-- Hamburger -->
        <button
          @click="$emit('toggle-sidebar')"
          class="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          aria-label="Open main menu"
        >
          <span class="sr-only">Open main menu</span>
          <svg class="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>

<script>
import { RouterLink } from "vue-router";
import instance from "./axios";

export default {
  name: "Navbar",
  components: { RouterLink },
  emits: ['toggle-sidebar'],
  data() {
    return {
      isProfileDropdownOpen: false,
      isNotificationDropdownOpen: false,
      fullName: "",
      email: "",
      notifications: [
        "Hadhri Ramez vous a envoyé un doc.",
        "Hadhri Jasser vous a envoyé un doc.",
        "Nouveau modèle disponible",
      ],
    };
  },
  computed: {
    initials() {
      if (!this.fullName) return "?";
      const parts = this.fullName.trim().split(" ");
      return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
    },
  },
  mounted() {
    this.loadUserInfo();
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
  },
  methods: {
   async loadUserInfo() {
   

   await  instance.get("/api/User", {
       
      })
      .then((response) => {
        
        const data = response.data;
        this.fullName = `${data.firstName} ${data.lastName}`;
        this.email = data.email;
      })
      .catch((error) => {
        console.error("Error fetching user info with auth:", error);
      });
  },
    toggleNotificationDropdown() {
      this.isNotificationDropdownOpen = !this.isNotificationDropdownOpen;
      this.isProfileDropdownOpen = false;
    },
    toggleProfileDropdown() {
      this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
      this.isNotificationDropdownOpen = false;
    },
    closeProfileDropdown() {
      this.isProfileDropdownOpen = false;
    },
    handleClickOutside(event) {
      const notification = this.$refs.notificationContainer || this.$refs.mobileNotificationContainer;
      if (notification && !notification.contains(event.target)) this.isNotificationDropdownOpen = false;
      if (this.$refs.profileDropdownContainer && !this.$refs.profileDropdownContainer.contains(event.target)) this.isProfileDropdownOpen = false;
    },
    handleNotificationClick(notification, index) {
      this.notifications.splice(index, 1);
      this.isNotificationDropdownOpen = false;
    },
    logout() {
      this.closeProfileDropdown();
      localStorage.removeItem("authToken");
      this.fullName = "Nom Prénom";
      this.email = "email@example.com";
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
