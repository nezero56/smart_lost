import axios from 'axios';
import authService from './authService';

const API_URL = '/api/';

class ItemService {
  // Lost Items
  createLostItem(itemData) {
    return axios.post(API_URL + 'lost-items', itemData, {
      headers: authService.getAuthHeader()
    });
  }

  getLostItems() {
    return axios.get(API_URL + 'lost-items');
  }

  getMyLostItems() {
    return axios.get(API_URL + 'lost-items/my-items', {
      headers: authService.getAuthHeader()
    });
  }

  searchLostItems(keyword) {
    return axios.get(API_URL + 'lost-items/search', {
      params: { keyword }
    });
  }

  // Found Items
  createFoundItem(itemData) {
    return axios.post(API_URL + 'found-items', itemData, {
      headers: authService.getAuthHeader()
    });
  }

  getFoundItems() {
    return axios.get(API_URL + 'found-items');
  }

  getMyFoundItems() {
    return axios.get(API_URL + 'found-items/my-items', {
      headers: authService.getAuthHeader()
    });
  }

  searchFoundItems(keyword) {
    return axios.get(API_URL + 'found-items/search', {
      params: { keyword }
    });
  }

  // Categories
  getCategories() {
    return axios.get(API_URL + 'categories');
  }

  // Matches
  getMatchesForLostItem(lostItemId) {
    return axios.get(API_URL + 'matches/lost-item/' + lostItemId, {
      headers: authService.getAuthHeader()
    });
  }

  getMatchesForFoundItem(foundItemId) {
    return axios.get(API_URL + 'matches/found-item/' + foundItemId, {
      headers: authService.getAuthHeader()
    });
  }

  updateMatchStatus(matchId, status) {
    return axios.put(API_URL + 'matches/' + matchId + '/status', 
      { status }, 
      { headers: authService.getAuthHeader() }
    );
  }
}

export default new ItemService();