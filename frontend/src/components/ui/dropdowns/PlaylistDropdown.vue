<script setup lang="ts">
import TheDropdown from '@/components/ui/dropdowns/TheDropdown.vue'
import type { Playlist } from '@/types/playlist'
import TheDropdownItem from '@/components/ui/dropdowns/TheDropdownItem.vue'
import { useConfirmDialog } from '@vueuse/core'
import { usePlaylistDropdown } from '@/composables/usePlaylistDropdown.ts'
import { ref } from 'vue'
import DeleteConfirmationModal from '@/components/ui/DeleteConfirmationModal.vue'
import EditPlaylistModal from '@/components/ui/EditPlaylistModal.vue'

const props = defineProps<{ playlist: Playlist }>()

const { onReveal } = useConfirmDialog()

const deleteModal = useConfirmDialog()
const editModal = useConfirmDialog()

const { deletePlaylistMutation, editPlaylistMutation } = usePlaylistDropdown()
const isOpened = ref(false)
const selectedPlaylist = ref<Playlist | null>(null)

onReveal((data) => {
  selectedPlaylist.value = data
})

async function openDeleteConfirm(playlist: Playlist) {
  isOpened.value = false

  const { data: isConfirmed } = await deleteModal.reveal(playlist)
  if (isConfirmed) {
    deletePlaylistMutation.mutate(playlist.id as string)
  }

  selectedPlaylist.value = null
}

async function openEditModal(playlist: Playlist) {
  isOpened.value = false
  selectedPlaylist.value = playlist

  const { data } = await editModal.reveal()
  if (data) {
    editPlaylistMutation.mutate(data)
  }

  selectedPlaylist.value = null
}
</script>

<template>
  <the-dropdown v-model="isOpened">
    <the-dropdown-item @click.stop="openEditModal(playlist)">
      <img src="@/assets/icons/pen.png" class="w-4 h-4 invert opacity-70" />
      Edit details
    </the-dropdown-item>
    <the-dropdown-item @click.stop="openDeleteConfirm(playlist)">
      <img src="@/assets/icons/remove.png" class="w-4 h-4 invert opacity-70" />
      Delete
    </the-dropdown-item>
  </the-dropdown>

  <delete-confirmation-modal
    :selected-playlist="selectedPlaylist"
    :is-revealed="deleteModal.isRevealed.value"
    @confirm="deleteModal.confirm(true)"
    @cancel="deleteModal.cancel"
  />

  <edit-playlist-modal
    :selected-playlist="selectedPlaylist"
    :is-revealed="editModal.isRevealed.value"
    @confirm="(data) => editModal.confirm(data)"
    @cancel="editModal.cancel"
  />
</template>
