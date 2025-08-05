/**
 * Node class for Doubly Linked List
 * Each node contains a song and pointers to next/prev nodes
 */
class ListNode {
  constructor(song) {
    this.song = song
    this.next = null
    this.prev = null
  }
}

/**
 * Doubly Linked List Implementation for Playlist Management
 * Supports O(1) insertion/deletion at ends, O(n) at arbitrary positions
 */
export class DoublyLinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.size = 0
  }

  /**
   * Add song to end of playlist
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  append(song) {
    const newNode = new ListNode(song)

    if (!this.head) {
      this.head = this.tail = newNode
    } else {
      this.tail.next = newNode
      newNode.prev = this.tail
      this.tail = newNode
    }

    this.size++
    return song
  }

  /**
   * Add song to beginning of playlist
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  prepend(song) {
    const newNode = new ListNode(song)

    if (!this.head) {
      this.head = this.tail = newNode
    } else {
      newNode.next = this.head
      this.head.prev = newNode
      this.head = newNode
    }

    this.size++
    return song
  }

  /**
   * Insert song at specific index
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  insertAt(index, song) {
    if (index < 0 || index > this.size) {
      throw new Error("Index out of bounds")
    }

    if (index === 0) return this.prepend(song)
    if (index === this.size) return this.append(song)

    const newNode = new ListNode(song)
    const current = this.getNodeAt(index)

    newNode.next = current
    newNode.prev = current.prev
    current.prev.next = newNode
    current.prev = newNode

    this.size++
    return song
  }

  /**
   * Remove song at specific index
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  removeAt(index) {
    if (index < 0 || index >= this.size) {
      throw new Error("Index out of bounds")
    }

    let nodeToRemove

    if (index === 0) {
      nodeToRemove = this.head
      this.head = this.head.next
      if (this.head) {
        this.head.prev = null
      } else {
        this.tail = null
      }
    } else if (index === this.size - 1) {
      nodeToRemove = this.tail
      this.tail = this.tail.prev
      this.tail.next = null
    } else {
      nodeToRemove = this.getNodeAt(index)
      nodeToRemove.prev.next = nodeToRemove.next
      nodeToRemove.next.prev = nodeToRemove.prev
    }

    this.size--
    return nodeToRemove.song
  }

  /**
   * Move song from one position to another
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  move(fromIndex, toIndex) {
    if (fromIndex < 0 || fromIndex >= this.size || toIndex < 0 || toIndex >= this.size) {
      throw new Error("Index out of bounds")
    }

    if (fromIndex === toIndex) return

    const song = this.removeAt(fromIndex)
    const adjustedToIndex = toIndex > fromIndex ? toIndex - 1 : toIndex
    this.insertAt(adjustedToIndex, song)
  }

  /**
   * Reverse the entire playlist
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  reverse() {
    if (this.size <= 1) return

    let current = this.head
    let temp = null

    // Swap next and prev for all nodes
    while (current) {
      temp = current.prev
      current.prev = current.next
      current.next = temp
      current = current.prev // Move to next node (which is now prev)
    }

    // Swap head and tail
    temp = this.head
    this.head = this.tail
    this.tail = temp
  }

  /**
   * Get node at specific index (helper method)
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  getNodeAt(index) {
    if (index < 0 || index >= this.size) {
      throw new Error("Index out of bounds")
    }

    let current

    // Optimize by starting from head or tail based on index
    if (index < this.size / 2) {
      current = this.head
      for (let i = 0; i < index; i++) {
        current = current.next
      }
    } else {
      current = this.tail
      for (let i = this.size - 1; i > index; i--) {
        current = current.prev
      }
    }

    return current
  }

  /**
   * Get song at specific index
   * Time Complexity: O(n)
   * Space Complexity: O(1)
   */
  get(index) {
    return this.getNodeAt(index).song
  }

  /**
   * Convert to array for API responses
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  toArray() {
    const result = []
    let current = this.head

    while (current) {
      result.push(current.song.toJSON())
      current = current.next
    }

    return result
  }

  /**
   * Get playlist size
   * Time Complexity: O(1)
   */
  getSize() {
    return this.size
  }

  /**
   * Check if playlist is empty
   * Time Complexity: O(1)
   */
  isEmpty() {
    return this.size === 0
  }

  /**
   * Clear entire playlist
   * Time Complexity: O(1)
   * Space Complexity: O(1)
   */
  clear() {
    this.head = null
    this.tail = null
    this.size = 0
  }
}

export default DoublyLinkedList
