const pool = require("./pool");

//register User 
async function createUser(first_name, last_name, username, password, role, semester, division) {
  await pool.query(
    `INSERT INTO users(first_name, last_name, username, password, role, semester, division)
     VALUES($1,$2,$3,$4,$5,$6,$7)`,
    [first_name, last_name, username, password, role, semester, division]
  );
}
// LOGIN 

async function getUserByUsername(username){
    const {rows} = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    return rows[0];
}

// session 

async function getUserById(id){
    const {rows} = await pool.query("SELECT * FROM users WHERE id = $1", [id])
    return rows[0]

}

//manage users 

async function getAllUsers(){
    const {rows} = await pool.query("SELECT * FROM users");
    return rows;
}

// update user by admin 

async function updateUser(id, first_name, last_name, username, role, semester, division) {
  await pool.query(
    `UPDATE users
     SET first_name = $2,
         last_name = $3,
         username = $4,
         role = $5,
         semester = $6,
         division = $7
     WHERE id = $1`,
    [id, first_name, last_name, username, role, semester, division]
  );
}

// delete by admin

async function deleteUser(id){
    await pool.query(`DELETE FROM users WHERE id= $1`, [id]);
}


// Updates 

async function getAllUpdates() {
    const {rows} =await pool.query(`SELECT * FROM updates ORDER BY created_at DESC`)
    return rows;
}

//create update by teacher

async function createUpdate(title, text, category, semester, deadline, user_id) {
  await pool.query(
    `INSERT INTO updates(title, text, category, semester, deadline, user_id)
     VALUES($1,$2,$3,$4,$5,$6)`,
    [title, text, category, semester, deadline, user_id]
  );
}

// DELETE

async function deleteUpdate(id){
    await pool.query(`DELETE FROM updates WHERE id=$1`, [id])
}

async function getUpdatesBySemester(semester) {
  const { rows } = await pool.query(
    `SELECT * FROM updates
     WHERE semester = $1 OR semester IS NULL
     ORDER BY created_at DESC`,
    [semester]
  );
  return rows;
}
//PLACEMENTS 

async function getAllPlacements(){
     const {rows} =await pool.query(`SELECT * FROM placements ORDER BY created_at DESC`)
    return rows;
}

async function getPlacementsBySemester(semester) {
  const { rows } = await pool.query(
    `SELECT * FROM placements
     WHERE semester = $1
     ORDER BY deadline ASC`,
    [semester]
  );
  return rows;
}


// for each placement
async function getPlacementById(id){
    const {rows} = await pool.query(`SELECT * FROM placements WHERE id=$1`, [id]);
    return rows[0]
}

// create placement

async function createPlacement(company, role_name, description, semester, deadline, eligibility, user_id) {
  await pool.query(
    `INSERT INTO placements(company, role_name, description, semester, deadline, eligibility, user_id)
     VALUES($1,$2,$3,$4,$5,$6,$7)`,
    [company, role_name, description, semester, deadline, eligibility, user_id]
  );
}

async function deletePlacement(id){
    await pool.query(`DELETE FROM placements WHERE id = $1`, [id])
}


module.exports = {
  createUser,
  getUserByUsername,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
  getAllUpdates,
  createUpdate,
  deleteUpdate,
  getAllPlacements,
  getPlacementById,
  createPlacement,
  deletePlacement,
  getUpdatesBySemester,
  getPlacementsBySemester
};