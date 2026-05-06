<script setup lang="ts">
import TheDropdownItem from '@/components/ui/dropdowns/TheDropdownItem.vue'
import TheDropdown from '@/components/ui/dropdowns/TheDropdown.vue'
import { computed, ref, watchEffect } from 'vue'
import type { Track } from '@/types/track.ts'
import { useLikedTracksQuery } from '@/queries/useLikedTracksQuery.ts'
import { useLikedTracks } from '@/composables/useLikedTracks.ts'
import { useToast } from 'vue-toastification'
import { useAllPlaylistsQuery } from '@/queries/useAllPlaylistsQuery.ts'
import type { Playlist } from '@/types/playlist.ts'
import { usePlaylistDropdown } from '@/composables/usePlaylistDropdown.ts'

const props = defineProps<{ track: Track }>()
const toast = useToast()
const isOpened = ref(false)
const closeDropdown = () => (isOpened.value = false)
const { data: likedTracks } = useLikedTracksQuery() // better to do that on backend
const { data: playlistData } = useAllPlaylistsQuery()

const isLiked = computed(() => {
  return likedTracks.value?.some((t) => t.track.number === props.track.number)
})

const { add: addToLiked, remove: removeFromLiked } = useLikedTracks()
const { addToPlaylist } = usePlaylistDropdown()

function addToLikedTracks() {
  if (props.track) {
    addToLiked(props.track, {
      onSuccess: () => {
        closeDropdown()
        toast.success('Saved to Liked Songs')
      },
      onError: () => {
        isLiked ? toast.error('The track is already saved') : toast.error('Failed to save to Liked Songs')
      },
    })
  }
}

function removeFromLikedTracks() {
  if (props.track && isLiked) {
    removeFromLiked(props.track, {
      onSuccess: () => {
        closeDropdown()
        toast.success('Removed from Liked Songs')
      },
      onError: () => {
        toast.error('Failed to remove track from Liked Songs')
      },
    })
  }
}

function addTrackToPlaylist(playlist: Playlist) {
  if (props.track && playlist) {
    addToPlaylist({track: props.track,  playlist},{
      onSuccess: () => {
        closeDropdown()
        toast.success(`Track added to ${playlist.title}`)
      },
      onError: () => {
        isLiked ? toast.error('The track is already added') : toast.error('Failed to add track')
      }
    })
  }
}

// watchEffect(() => {
//   console.log(data.value)
// })
// console.log(props.track)
</script>

<template>
  <the-dropdown v-model="isOpened">
    <the-dropdown-item @click.stop>
      <img src="@/assets/icons/plus.png" class="w-3.5 h-3.5 invert opacity-70" />
        Add to playlist
      <ul class="w-full mt-3 border-t border-white/10 pt-1 max-h-40 overflow-y-auto">
        <li
          v-for="playlist in playlistData"
          :key="playlist.id"
          class="px-2 py-1.5 rounded text-xs text-neutral-400 hover:bg-neutral-700 hover:text-white truncate"
          @click.stop="addTrackToPlaylist(playlist)"
        >
          {{ playlist.title }}
        </li>
      </ul>
    </the-dropdown-item>
    <the-dropdown-item v-if="isLiked" @click.stop="removeFromLikedTracks">
        <img src="@/assets/icons/check.png" class="w-4 h-4 shrink-0" />
        Remove from Liked Songs
    </the-dropdown-item>
    <the-dropdown-item v-else @click.stop="addToLikedTracks">
        <img src="@/assets/icons/check-mark.png" class="w-4 h-4 shrink-0 invert opacity-70" />
        Save to Liked Songs
    </the-dropdown-item>
  </the-dropdown>
</template>
