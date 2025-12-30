const fs = require('fs').promises;
const path = require('path');

class StorageService {
  constructor() {
    this.dataDir = path.join(__dirname, '../data');
    this.initializeStorage();
  }

  async initializeStorage() {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
      
      // Initialize data files if they don't exist
      const collections = ['users', 'properties', 'agreements', 'feedback', 'customer_properties'];
      
      for (const collection of collections) {
        const filePath = path.join(this.dataDir, `${collection}.json`);
        try {
          await fs.access(filePath);
        } catch (error) {
          // File doesn't exist, create it
          await fs.writeFile(filePath, JSON.stringify({}), 'utf8');
        }
      }
    } catch (error) {
      console.error('Error initializing storage:', error);
    }
  }

  async getFilePath(collection) {
    return path.join(this.dataDir, `${collection}.json`);
  }

  async readCollection(collection) {
    try {
      const filePath = await this.getFilePath(collection);
      const data = await fs.readFile(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading collection ${collection}:`, error);
      return {};
    }
  }

  async writeCollection(collection, data) {
    try {
      const filePath = await this.getFilePath(collection);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
      console.error(`Error writing collection ${collection}:`, error);
      throw error;
    }
  }

  // Generate unique ID
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Get all items from a collection
  async getAll(collection, filter = null) {
    const data = await this.readCollection(collection);
    let items = Object.values(data);
    
    if (filter && typeof filter === 'function') {
      items = items.filter(filter);
    }
    
    return items;
  }

  // Get item by ID
  async getById(collection, id) {
    const data = await this.readCollection(collection);
    return data[id] || null;
  }

  // Save item (create or update)
  async save(collection, id, item) {
    const data = await this.readCollection(collection);
    
    // Add timestamps
    const now = new Date().toISOString();
    if (!data[id]) {
      item.createdAt = now;
    }
    item.updatedAt = now;
    item.id = id;
    
    data[id] = item;
    await this.writeCollection(collection, data);
    return item;
  }

  // Create new item
  async create(collection, item) {
    const id = this.generateId();
    return await this.save(collection, id, item);
  }

  // Update existing item
  async update(collection, id, updates) {
    const data = await this.readCollection(collection);
    
    if (!data[id]) {
      throw new Error(`Item with ID ${id} not found in collection ${collection}`);
    }
    
    const updatedItem = {
      ...data[id],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    data[id] = updatedItem;
    await this.writeCollection(collection, data);
    return updatedItem;
  }

  // Delete item
  async delete(collection, id) {
    const data = await this.readCollection(collection);
    
    if (!data[id]) {
      throw new Error(`Item with ID ${id} not found in collection ${collection}`);
    }
    
    const deletedItem = data[id];
    delete data[id];
    await this.writeCollection(collection, data);
    return deletedItem;
  }

  // Find items by criteria
  async find(collection, criteria) {
    const items = await this.getAll(collection);
    
    return items.filter(item => {
      return Object.keys(criteria).every(key => {
        const value = criteria[key];
        
        if (typeof value === 'object' && value !== null) {
          // Handle nested object queries
          if (value.$in && Array.isArray(value.$in)) {
            return value.$in.includes(item[key]);
          }
          if (value.$regex) {
            const regex = new RegExp(value.$regex, value.$options || 'i');
            return regex.test(item[key]);
          }
          if (value.$gte !== undefined) {
            return item[key] >= value.$gte;
          }
          if (value.$lte !== undefined) {
            return item[key] <= value.$lte;
          }
        }
        
        return item[key] === value;
      });
    });
  }

  // Find one item by criteria
  async findOne(collection, criteria) {
    const items = await this.find(collection, criteria);
    return items.length > 0 ? items[0] : null;
  }

  // Count items in collection
  async count(collection, criteria = {}) {
    if (Object.keys(criteria).length === 0) {
      const data = await this.readCollection(collection);
      return Object.keys(data).length;
    }
    
    const items = await this.find(collection, criteria);
    return items.length;
  }

  // Check if item exists
  async exists(collection, id) {
    const item = await this.getById(collection, id);
    return item !== null;
  }

  // Get paginated results
  async paginate(collection, options = {}) {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      filter = null
    } = options;
    
    let items = await this.getAll(collection, filter);
    
    // Sort items
    items.sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      
      if (sortOrder === 'desc') {
        return bValue > aValue ? 1 : bValue < aValue ? -1 : 0;
      } else {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      }
    });
    
    // Calculate pagination
    const total = items.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedItems = items.slice(offset, offset + limit);
    
    return {
      data: paginatedItems,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    };
  }

  // Backup data
  async backup() {
    const backupDir = path.join(this.dataDir, 'backups');
    await fs.mkdir(backupDir, { recursive: true });
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(backupDir, `backup-${timestamp}`);
    
    // Copy all data files to backup directory
    const files = await fs.readdir(this.dataDir);
    const jsonFiles = files.filter(file => file.endsWith('.json'));
    
    for (const file of jsonFiles) {
      const sourcePath = path.join(this.dataDir, file);
      const destPath = path.join(backupPath, file);
      await fs.mkdir(path.dirname(destPath), { recursive: true });
      await fs.copyFile(sourcePath, destPath);
    }
    
    return backupPath;
  }
}

// Create singleton instance
const storageService = new StorageService();

module.exports = storageService;