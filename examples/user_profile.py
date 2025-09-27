# user_profile.py
def get_user_info(users, user_id):
    """Get user information by ID"""
    user = users[user_id]  # Bug: KeyError if user_id doesn't exist
    return f"Name: {user['name']}, Email: {user['email']}"

def calculate_discount(user_type, amount):
    """Calculate discount based on user type"""
    discounts = {
        'premium': 0.20,
        'regular': 0.10
    }
    discount_rate = discounts[user_type]  # Bug: KeyError for invalid user_type
    return amount * discount_rate

# Test data
users_db = {
    1: {'name': 'Alice', 'email': 'alice@example.com'},
    2: {'name': 'Bob', 'email': 'bob@example.com'}
}

# This will crash
print(get_user_info(users_db, 3))  # User ID 3 doesn't exist
print(calculate_discount('student', 100))  # 'student' type not in discounts