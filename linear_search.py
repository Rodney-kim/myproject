def linear_search(list, target):
    """
    Returns the index of the target if found in the list, otherwise return none.
    """
    for i in range(0, len(list)):
        if list[i] == target:
            return i
    return None


def verify(index):
    if index is not None:
        print("Target found at index", index)
    else:
        print("Target not found in the list.")


numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
result = linear_search(numbers, 5)
verify(result)


"""
so this is linear search algorithm in code
"""

 