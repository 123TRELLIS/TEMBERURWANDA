<template>
  <section class="min-h-screen bg-slate-50 text-slate-900 px-6 py-16">
    <div class="max-w-4xl mx-auto space-y-8">
      <h1 class="text-5xl font-[fantasy] font-bold text-blue-700 text-center">Video Highlights</h1>
      <p class="text-center text-lg text-slate-600">Watch short stories from Rwanda, including travel tips, culture, and natural beauty.</p>
      <div class="grid gap-6 md:grid-cols-2">
        <div class="rounded-3xl bg-white p-8 shadow-sm">
          <h2 class="font-semibold text-slate-900">Rwanda Adventure</h2>
          <video controls class="mt-3 w-full rounded-lg">
            <source src="https://youtu.be/UHvo7ZQPUQU?si=gBGgo7E-14DK41Y9" type="video/mp4">
          </video>
          <p class="mt-3 text-slate-600">Discover iconic destinations and memorable moments from our tours.</p>
        </div>
        <div class="rounded-3xl bg-white p-8 shadow-sm">
          <video controls class="mt-3 w-full rounded-lg">
            <source src="https://youtu.be/2p9Qt60W91Q?si=Wg6R6iTl_tN7VoyU" type="video/mp4">
          </video>
          <h2 class="font-semibold text-slate-900">Culture & Community</h2>
          <p class="mt-3 text-slate-600">See local life, traditional crafts, and community experiences.</p>
        </div>
      </div>
    </div>
  </section>
</template>
