# citizen = int(input("enter age:"))

citizen = [29,38,7,29,12,24,48,16,27,18]
new_voter_list = []
non_eligible = []
def voter_eligibility(citizen):
    for i in citizen:
        if i>=18:
            new_voter_list.append(i)
        else:
            non_eligible.append(i)
    print(new_voter_list)  
    print(non_eligible)

voter_eligibility(citizen)

