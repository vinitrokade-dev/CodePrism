# **Fibonacci Series in Python**
# =====================================

# The Fibonacci series is a sequence of numbers where each number is the sum of the two preceding ones, usually starting with 0 and 1.

# **Code**
# --------

# ```python
# def fibonacci(n):
    # """
    # Returns the Fibonacci series up to the nth term.
    
    # Parameters:
    # n (int): The number of terms in the series.
    
    # Returns:
    # list: A list of Fibonacci numbers up to the nth term.
    # """
    # fib_series = [0, 1]
    # while len(fib_series) < n:
    #     fib_series.append(fib_series[-1] + fib_series[-2])
    # return fib_series

# Example usage
# n = 10  # Change this to generate a different number of terms
# print(fibonacci(n))
# ```

# **Explanation**
# ---------------

# 1. The `fibonacci` function takes an integer `n` as input, representing the number of terms to generate in the Fibonacci series.
# 2. The function initializes a list `fib_series` with the first two Fibonacci numbers, 0 and 1.
# 3. The function enters a while loop that continues until the length of `fib_series` is equal to `n`.
# 4. Inside the loop, the function appends the sum of the last two numbers in the series to the end of the list.
# 5. Once the loop finishes, the function returns the complete Fibonacci series.

# **Example Output**
# ------------------

# For `n = 10`, the output will be:
# ```
# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
# ```
# This represents the first 10 terms of the Fibonacci series.