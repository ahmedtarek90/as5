/* s

PART 1: ERD (Musicana Records)
- Musicians can play many Instruments (M:N).
- Albums have many Songs (1:M).
- Musicians perform many Songs (M:N).
- One Musician is a Producer for many Albums (1:M).

PART 2: Mapping
- User (id, firstName, lastName, userName, email, password, role, phone).
- Product (id, name, stock, price, isDeleted, userId).
- userId is the Foreign Key from User table.
*/

