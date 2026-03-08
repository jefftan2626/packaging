<template>
  <footer class="bg-neutral-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div>
          <h3 class="text-lg font-semibold mb-4">
            Packaging Automation
          </h3>
          <p class="text-neutral-400 text-sm">
            Leading provider of end-of-line packaging automation solutions for medical devices, pharmaceuticals, gloves, and FMCG industries.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-md font-semibold mb-4">
            Quick Links
          </h4>
          <ul class="space-y-2">
            <li>
              <NuxtLink
                to="/"
                class="text-neutral-400 hover:text-white transition-colors text-sm"
              >
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/about"
                class="text-neutral-400 hover:text-white transition-colors text-sm"
              >
                About Us
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/gallery"
                class="text-neutral-400 hover:text-white transition-colors text-sm"
              >
                Gallery
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/blog"
                class="text-neutral-400 hover:text-white transition-colors text-sm"
              >
                Blog
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h4 class="text-md font-semibold mb-4">
            Services
          </h4>
          <ul class="space-y-2">
            <li class="text-neutral-400 text-sm">
              Consultation & Design
            </li>
            <li class="text-neutral-400 text-sm">
              Manufacturing
            </li>
            <li class="text-neutral-400 text-sm">
              Installation
            </li>
            <li class="text-neutral-400 text-sm">
              Training
            </li>
            <li class="text-neutral-400 text-sm">
              After-Sales Support
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-md font-semibold mb-4">
            Contact Us
          </h4>
          <ul class="space-y-2 text-sm">
            <li class="text-neutral-400">
              <span class="flex items-center gap-2">
                <UIcon
                  name="i-lucide-map-pin"
                  class="w-4 h-4"
                />
                Malaysia HQ
              </span>
            </li>
            <li class="text-neutral-400">
              <span class="flex items-center gap-2">
                <UIcon
                  name="i-lucide-phone"
                  class="w-4 h-4"
                />
                +60 3-XXXX XXXX
              </span>
            </li>
            <li class="text-neutral-400">
              <span class="flex items-center gap-2">
                <UIcon
                  name="i-lucide-mail"
                  class="w-4 h-4"
                />
                info@packaging-automation.com
              </span>
            </li>
          </ul>

          <!-- Social Links -->
          <div class="flex space-x-4 mt-4">
            <a
              href="#"
              class="text-neutral-400 hover:text-white transition-colors"
            >
              <UIcon
                name="i-simple-icons-linkedin"
                class="w-5 h-5"
              />
            </a>
            <a
              href="#"
              class="text-neutral-400 hover:text-white transition-colors"
            >
              <UIcon
                name="i-simple-icons-facebook"
                class="w-5 h-5"
              />
            </a>
            <a
              href="#"
              class="text-neutral-400 hover:text-white transition-colors"
            >
              <UIcon
                name="i-simple-icons-twitter"
                class="w-5 h-5"
              />
            </a>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-neutral-800 mt-12 pt-8 text-center">
        <p class="text-neutral-400 text-sm">
          © {{ new Date().getFullYear() }} Packaging Automation. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
