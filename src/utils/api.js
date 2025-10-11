import axios from "axios";

const API_BASE_URL = "http://localhost:8888/api/v1";
export const IMAGE_BASE_URL = "http://localhost:8888/uploads/";

class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: { "Content-Type": "application/json" },
    });

    // --- Response Interceptor ---
    this.api.interceptors.response.use(
      (response) => {
        const data = response.data;

        if (data?.success && Array.isArray(data.data)) return data.data;
        if (data?.data) {
          if (Array.isArray(data.data)) return data.data;
          if (Array.isArray(data.data.data)) return data.data.data;
        }
        if (Array.isArray(data)) return data;

        if (typeof data === "object" && data !== null) {
          const keys = [
            "card",
            "author",
            "guides",
            "cart",
            "category",
            "news",
            "order",
            "tour",
            "slider",
            "shops",
          ];
          for (const key of keys) {
            if (data[key]) return data[key];
          }
        }

        return data || [];
      },
      (error) => {
        console.error("API request failed:", error);
        throw error;
      }
    );
  }

  // --- Slider API ---
  getSlider = () => this.api.get("/slider");
  createSlider = (formData) =>
    this.api.post("/slider", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

  updateSlider = (id, formData) =>
    this.api.put(`/slider/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteSlider = (id) => this.api.delete(`/slider/${id}`);

  // --- Submit API ---
  getSubmit = () => this.api.get("/submit");
  deleteSubmit = (id) => this.api.delete(`/submit/${id}`);

  // --- Category API ---
  getCategories = () => this.api.get("/categories");
  getCategory = (id) => this.api.get(`/categories/${id}`);
  createCategory = (data) =>
    this.api.post("/categories", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  updateCategory = (id, data) =>
    this.api.put(`/categories/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteCategory = (id) => this.api.delete(`/categories/${id}`);

  // --- User API ---
  getUsers = () => this.api.get("/user");
  getUser = (id) => this.api.get(`/user/${id}`);
  createUser = (data) => this.api.post("/user", data);
  updateUser = (id, data) => this.api.put(`/user/${id}`, data);
  deleteUser = (id) => this.api.delete(`/user/${id}`);

  // --- Orders API (plural!) ---
  getOrders = () => this.api.get("/orders");
  getOrder = (id) => this.api.get(`/orders/${id}`);
  createOrder = (data) => this.api.post("/orders", data);
  updateOrder = (id, data) => this.api.put(`/orders/${id}`, data);
  deleteOrder = (id) => this.api.delete(`/orders/${id}`);

  // --- Cart API ---
  getCarts = () => this.api.get("/cart");
  getCart = (id) => this.api.get(`/cart/${id}`);
  createCart = (data) => this.api.post("/cart", data);
  updateCart = (id, data) => this.api.put(`/cart/${id}`, data);
  deleteCart = (id) => this.api.delete(`/cart/${id}`);

  // --- Course API ---
  getCourses = () => this.api.get("/course");
  getCourse = (id) => this.api.get(`/course/${id}`);
  createCourse = (data) =>
    this.api.post("/course", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  updateCourse = (id, data) =>
    this.api.put(`/course/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteCourse = (id) => this.api.delete(`/course/${id}`);

  // --- Invoice API ---
  getInvoices = () => this.api.get("/invoice");
  getInvoice = (id) => this.api.get(`/invoice/${id}`);
  createInvoice = (data) => this.api.post("/invoice", data);
  updateInvoice = (id, data) => this.api.put(`/invoice/${id}`, data);
  deleteInvoice = (id) => this.api.delete(`/invoice/${id}`);

  // --- News API ---
  getNews = () => this.api.get("/news");
  getNewsItem = (id) => this.api.get(`/news/${id}`);
  createNews = (data) =>
    this.api.post("/news", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  updateNews = (id, data) =>
    this.api.put(`/news/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteNews = (id) => this.api.delete(`/news/${id}`);

  // --- Recycling API ---
  getRecyclings = () => this.api.get("/recycling");
  getRecycling = (id) => this.api.get(`/recycling/${id}`);
  createRecycling = (data) => this.api.post("/recycling", data);
  updateRecycling = (id, data) => this.api.put(`/recycling/${id}`, data);
  deleteRecycling = (id) => this.api.delete(`/recycling/${id}`);

  // --- Shop API ---
  getShops = () => this.api.get("/shop");
  getShop = (id) => this.api.get(`/shop/${id}`);
  createShop = (data) =>
    this.api.post("/shop", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  updateShop = (id, data) =>
    this.api.put(`/shop/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteShop = (id) => this.api.delete(`/shop/${id}`);

  // --- Tour API ---
  getTours = () => this.api.get("/tour");
  getTour = (id) => this.api.get(`/tour/${id}`);
  createTour = (data) =>
    this.api.post("/tour", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  updateTour = (id, data) =>
    this.api.put(`/tour/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteTour = (id) => this.api.delete(`/tour/${id}`);

  // --- Guide API ---
  getGuides = () => this.api.get("/guides");
  getGuide = (id) => this.api.get(`/guides/${id}`);
  createGuide = (data) =>
    this.api.post("/guides", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  updateGuide = (id, data) =>
    this.api.put(`/guides/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  deleteGuide = (id) => this.api.delete(`/guides/${id}`);

  // --- Dashboard Stats ---
  async getDashboardStats() {
    try {
      const [
        users,
        orders,
        carts,
        categories,
        invoices,
        news,
        recyclings,
        shops,
        courses,
      ] = await Promise.all([
        this.getUsers(),
        this.getOrders(),
        this.getCarts(),
        this.getCategories(),
        this.getInvoices(),
        this.getNews(),
        this.getRecyclings(),
        this.getShops(),
        this.getCourses(),
      ]);

      const totalRevenue = Array.isArray(orders)
        ? orders.reduce(
            (sum, order) => sum + (order.total || order.amount || 0),
            0
          )
        : 0;

      return {
        totalUsers: users?.length || 0,
        totalOrders: orders?.length || 0,
        totalCart: carts?.length || 0,
        totalCategory: categories?.length || 0,
        totalInvoice: invoices?.length || 0,
        totalNews: news?.length || 0,
        totalRecycling: recyclings?.length || 0,
        totalShop: shops?.length || 0,
        totalCourse: courses?.length || 0,
        totalRevenue,
        recentOrders: Array.isArray(orders) ? orders.slice(0, 5) : [],
      };
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
      throw error;
    }
  }
}

export default new ApiService();
