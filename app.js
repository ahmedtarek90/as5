//part 3

const mysql = require('mysql2/promise');

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'retail_store'
};

async function main() {
  let connection;
  
  try {
    console.log('Connecting to database...');
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected successfully!\n');

    console.log('=== Task 1: Creating Tables ===');
    await createTables(connection);
    
    console.log('\n=== Task 2: Adding Category Column ===');
    await addCategoryColumn(connection);
    
    console.log('\n=== Task 3: Removing Category Column ===');
    await removeCategoryColumn(connection);
    
    console.log('\n=== Task 4: Changing ContactNumber Data Type ===');
    await changeContactNumberType(connection);
    
    console.log('\n=== Task 5: Adding NOT NULL Constraint ===');
    await addNotNullConstraint(connection);
    
    console.log('\n=== Task 6: Inserting Data ===');
    await insertData(connection);
    
    console.log('\n=== Task 7: Updating Bread Price ===');
    await updatePrice(connection);
    
    console.log('\n=== Task 8: Deleting Eggs Product ===');
    await deleteProduct(connection);
    
    console.log('\n=== Task 9: Total Quantity Sold per Product ===');
    await getTotalQuantitySold(connection);
    
    console.log('\n=== Task 10: Product with Highest Stock ===');
    await getHighestStock(connection);
    
    console.log('\n=== Task 11: Suppliers Starting with F ===');
    await findSuppliersWithF(connection);
    
    console.log('\n=== Task 12: Unsold Products ===');
    await showUnsoldProducts(connection);
    
    console.log('\n=== Task 13: Sales with Product Name and Date ===');
    await getSalesWithProductName(connection);
    
    console.log('\n=== Task 14: Creating User and Granting Permissions ===');
    await createUserAndGrant(connection);
    
    console.log('\n=== Task 15: Revoking UPDATE Permission ===');
    await revokeUpdatePermission(connection);
    
    console.log('\n=== Task 16: Granting DELETE Permission ===');
    await grantDeletePermission(connection);
    
    console.log('\n=== All tasks completed successfully! ===');
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    if (connection) {
      await connection.end();
      console.log('\nDatabase connection closed.');
    }
  }
}

// 1
async function createTables(connection) {
  try {
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Suppliers (
        SupplierID INT PRIMARY KEY AUTO_INCREMENT,
        SupplierName VARCHAR(100) NOT NULL,
        ContactNumber VARCHAR(20)
      )
    `);
    console.log('Suppliers table created');
    
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Products (
        ProductID INT PRIMARY KEY AUTO_INCREMENT,
        ProductName VARCHAR(100),
        Price DECIMAL(10, 2),
        StockQuantity INT,
        SupplierID INT,
        FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
      )
    `);
    console.log('Products table created');
    
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Sales (
        SaleID INT PRIMARY KEY AUTO_INCREMENT,
        ProductID INT,
        QuantitySold INT,
        SaleDate DATE,
        FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
      )
    `);
    console.log('Sales table created');
  } catch (error) {
    console.error('Error creating tables:', error.message);
    throw error;
  }
}

// 2
async function addCategoryColumn(connection) {
  try {
    await connection.execute(`
      ALTER TABLE Products 
      ADD COLUMN Category VARCHAR(50)
    `);
    console.log('Category column added to Products table');
  } catch (error) {
    console.error('Error adding column:', error.message);
    throw error;
  }
}

// 3
async function removeCategoryColumn(connection) {
  try {
    await connection.execute(`
      ALTER TABLE Products 
      DROP COLUMN Category
    `);
    console.log('Category column removed from Products table');
  } catch (error) {
    console.error('Error removing column:', error.message);
    throw error;
  }
}

// 4
async function changeContactNumberType(connection) {
  try {
    await connection.execute(`
      ALTER TABLE Suppliers 
      MODIFY COLUMN ContactNumber VARCHAR(15)
    `);
    console.log('ContactNumber column changed to VARCHAR(15)');
  } catch (error) {
    console.error('Error changing column type:', error.message);
    throw error;
  }
}

// 5
async function addNotNullConstraint(connection) {
  try {
    await connection.execute(`
      ALTER TABLE Products 
      MODIFY COLUMN ProductName VARCHAR(100) NOT NULL
    `);
    console.log('NOT NULL constraint added to ProductName');
  } catch (error) {
    console.error('Error adding constraint:', error.message);
    throw error;
  }
}

// 6
async function insertData(connection) {
  try {
    const [supplierResult] = await connection.execute(`
      INSERT INTO Suppliers (SupplierName, ContactNumber) 
      VALUES ('FreshFoods', '01001234567')
    `);
    const supplierId = supplierResult.insertId;
    console.log('Supplier FreshFoods added with ID:', supplierId);
    
    await connection.execute(`
      INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) 
      VALUES ('Milk', 15.00, 50, ?)
    `, [supplierId]);
    console.log('Product Milk added');
    
    await connection.execute(`
      INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) 
      VALUES ('Bread', 10.00, 30, ?)
    `, [supplierId]);
    console.log('Product Bread added');
    
    await connection.execute(`
      INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) 
      VALUES ('Eggs', 20.00, 40, ?)
    `, [supplierId]);
    console.log('Product Eggs added');
    
    const [productResult] = await connection.execute(`
      SELECT ProductID FROM Products WHERE ProductName = 'Milk'
    `);
    const milkId = productResult[0].ProductID;
    
    await connection.execute(`
      INSERT INTO Sales (ProductID, QuantitySold, SaleDate) 
      VALUES (?, 2, '2025-05-20')
    `, [milkId]);
    console.log('Sale record added: 2 units of Milk on 2025-05-20');
    
  } catch (error) {
    console.error('Error inserting data:', error.message);
    throw error;
  }
}

// 7
async function updatePrice(connection) {
  try {
    await connection.execute(`
      UPDATE Products 
      SET Price = 25.00 
      WHERE ProductName = 'Bread'
    `);
    console.log('Bread price updated to 25.00');
  } catch (error) {
    console.error('Error updating price:', error.message);
    throw error;
  }
}

// 8
async function deleteProduct(connection) {
  try {
    await connection.execute(`
      DELETE FROM Products 
      WHERE ProductName = 'Eggs'
    `);
    console.log('Product Eggs deleted');
  } catch (error) {
    console.error('Error deleting product:', error.message);
    throw error;
  }
}

// 9
async function getTotalQuantitySold(connection) {
  try {
    const [results] = await connection.execute(`
      SELECT 
        p.ProductName,
        COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
    `);
    
    console.log('Total Quantity Sold per Product:');
    results.forEach(row => {
      console.log(`  ${row.ProductName}: ${row.TotalQuantitySold} units`);
    });
  } catch (error) {
    console.error('Error retrieving total quantity:', error.message);
    throw error;
  }
}

// 10
async function getHighestStock(connection) {
  try {
    const [results] = await connection.execute(`
      SELECT ProductName, StockQuantity 
      FROM Products 
      ORDER BY StockQuantity DESC 
      LIMIT 1
    `);
    
    if (results.length > 0) {
      console.log(`Product with highest stock: ${results[0].ProductName} (${results[0].StockQuantity} units)`);
    }
  } catch (error) {
    console.error('Error getting highest stock:', error.message);
    throw error;
  }
}

// 11
async function findSuppliersWithF(connection) {
  try {
    const [results] = await connection.execute(`
      SELECT SupplierName, ContactNumber 
      FROM Suppliers 
      WHERE SupplierName LIKE 'F%'
    `);
    
    console.log('Suppliers starting with F:');
    results.forEach(row => {
      console.log(`  ${row.SupplierName} - ${row.ContactNumber}`);
    });
  } catch (error) {
    console.error('Error finding suppliers:', error.message);
    throw error;
  }
}

// 12
async function showUnsoldProducts(connection) {
  try {
    const [results] = await connection.execute(`
      SELECT p.ProductName, p.Price, p.StockQuantity
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      WHERE s.SaleID IS NULL
    `);
    
    console.log('Products that have never been sold:');
    if (results.length === 0) {
      console.log('  (No unsold products)');
    } else {
      results.forEach(row => {
        console.log(`  ${row.ProductName} - Price: ${row.Price}, Stock: ${row.StockQuantity}`);
      });
    }
  } catch (error) {
    console.error('Error finding unsold products:', error.message);
    throw error;
  }
}

// 13
async function getSalesWithProductName(connection) {
  try {
    const [results] = await connection.execute(`
      SELECT 
        s.SaleID,
        p.ProductName,
        s.QuantitySold,
        s.SaleDate
      FROM Sales s
      JOIN Products p ON s.ProductID = p.ProductID
      ORDER BY s.SaleDate
    `);
    
    console.log('All Sales with Product Name and Date:');
    results.forEach(row => {
      console.log(`  Sale ID: ${row.SaleID}, Product: ${row.ProductName}, Quantity: ${row.QuantitySold}, Date: ${row.SaleDate}`);
    });
  } catch (error) {
    console.error('Error getting sales:', error.message);
    throw error;
  }
}

// 14
async function createUserAndGrant(connection) {
  try {
    await connection.execute(`
      CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'password123'
    `);
    console.log('User store_manager created');
    
    await connection.execute(`
      GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost'
    `);
    console.log('SELECT, INSERT, UPDATE permissions granted on all tables');
    
    await connection.execute(`FLUSH PRIVILEGES`);
    console.log('Privileges flushed');
  } catch (error) {
    console.error('Error creating user:', error.message);
    throw error;
  }
}

// 15
async function revokeUpdatePermission(connection) {
  try {
    await connection.execute(`
      REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost'
    `);
    console.log('UPDATE permission revoked from store_manager');
    
    await connection.execute(`FLUSH PRIVILEGES`);
  } catch (error) {
    console.error('Error revoking permission:', error.message);
    throw error;
  }
}

// 16
async function grantDeletePermission(connection) {
  try {
    await connection.execute(`
      GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost'
    `);
    console.log('DELETE permission granted to store_manager on Sales table only');
    
    await connection.execute(`FLUSH PRIVILEGES`);
  } catch (error) {
    console.error('Error granting permission:', error.message);
    throw error;
  }
}

main();

//part 1