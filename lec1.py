# n=10 
# for i in range(1,n+1):
#     print("*"*i)

# t = int(input("enter the number of test cases:"))
# while t>0:
#     matrix= [[1,2,3],
#             [4,5,6],
#             [7,8,9]]
#     for row in matrix:
#         for element in row:
#             print(element , end=" ")
#         print()
#     t=t-1


# matrix= [[1,2,3],
#             [4,5,6],
#             [7,8,9]]
# n = len(matrix)
# sum = 0
# for i in range(n):
#     sum = sum + matrix[i][i]
# print(sum)

# matrix= [[1,2,3],
#         [4,5,6],
#         [7,8,9]]

# for i in range(len(matrix)):
#     for j in range(len(matrix[i])):
#         matrix[i][j] = 0

# for row in matrix :
#     print(row)

# h="madam"
# reverse = h[::-1]

# if (reverse == h):
#     print("palindrom")
# else:
#     print("not paindrom")    



s = "programming"
result = 0

for i in range(len(s)):
    if s[i] not in result:
        result+=s[i]
print(result)